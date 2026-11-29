import {handle} from '../../commerce/server.mjs';
export const onRequest=context=>handle(context.request,context.env);
