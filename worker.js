// MAGIX FlipScout 0.4.0 — Cloudflare Worker
// Add EBAY_CLIENT_ID and EBAY_CLIENT_SECRET as Worker Secrets.
let tokenCache = { value: "", expiresAt: 0 };
const allowedOrigins = new Set(["https://danshish.github.io"]);
function headers(origin=""){const h={"Access-Control-Allow-Methods":"GET, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Cache-Control":"no-store","Content-Type":"application/json; charset=utf-8","X-Content-Type-Options":"nosniff"};if(allowedOrigins.has(origin))h["Access-Control-Allow-Origin"]=origin;return h;}
function reply(data,status=200,origin=""){return new Response(JSON.stringify(data),{status,headers:headers(origin)});}
export default {
 async fetch(request,env){
  const url=new URL(request.url),origin=request.headers.get("Origin")||"";
  if(origin&&!allowedOrigins.has(origin))return reply({error:"Origin not allowed."},403);
  if(request.method==="OPTIONS")return new Response(null,{status:204,headers:headers(origin)});
  if(request.method!=="GET"||url.pathname!=="/api/search")return reply({error:"Use GET /api/search?q=your+search"},404,origin);
  const q=(url.searchParams.get("q")||"").trim().slice(0,100);
  if(!q)return reply({error:"A search query is required."},400,origin);
  if(!env.EBAY_CLIENT_ID||!env.EBAY_CLIENT_SECRET)return reply({error:"eBay API credentials are not configured on this Worker."},503,origin);
  try{
   const now=Date.now();
   if(!tokenCache.value||tokenCache.expiresAt<now+60000){
    const auth=await fetch("https://api.ebay.com/identity/v1/oauth2/token",{method:"POST",headers:{"Authorization":"Basic "+btoa(env.EBAY_CLIENT_ID+":"+env.EBAY_CLIENT_SECRET),"Content-Type":"application/x-www-form-urlencoded"},body:"grant_type=client_credentials&scope="+encodeURIComponent("https://api.ebay.com/oauth/api_scope")});
    const a=await auth.json();
    if(!auth.ok)return reply({error:"eBay authentication failed. Check app credentials and API access."},502,origin);
    tokenCache={value:a.access_token,expiresAt:now+(a.expires_in||7200)*1000};
   }
   const api=new URL("https://api.ebay.com/buy/browse/v1/item_summary/search");
   api.searchParams.set("q",q);api.searchParams.set("limit","30");api.searchParams.set("filter","buyingOptions:{FIXED_PRICE}");
   const response=await fetch(api,{headers:{"Authorization":"Bearer "+tokenCache.value,"X-EBAY-C-MARKETPLACE-ID":"EBAY_GB","Accept":"application/json"}});
   const data=await response.json();
   if(!response.ok)return reply({error:"eBay listing search failed. Check Browse API access.",detail:data.errors?.[0]?.message||""},502,origin);
   const items=(data.itemSummaries||[]).map(x=>({title:x.title||"Untitled listing",price:Number(x.price?.value||0),currency:x.price?.currency||"GBP",condition:x.condition||"",url:x.itemWebUrl||"",shipping:x.shippingOptions?.[0]?.shippingCost?.value?"Shipping "+x.shippingOptions[0].shippingCost.currency+" "+x.shippingOptions[0].shippingCost.value:"Shipping shown on listing"}));
   return reply({source:"eBay UK Browse API",count:items.length,items},200,origin);
  }catch(e){return reply({error:"Worker could not reach eBay: "+e.message},502,origin);}
 }
};
