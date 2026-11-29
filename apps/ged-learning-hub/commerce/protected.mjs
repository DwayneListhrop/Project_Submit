import {authorizeAsset,protectedPath} from '@dbuilds/commerce-core/assets';
export {protectedPath};
export const authorize=(request,env)=>authorizeAsset(request,{...env,PRODUCT_ID:'ged-learning-hub'});
