import { author } from "./author";
import { blockContent } from "./blockContent";
import { category } from "./category";
import { post } from "./post";
import { seo } from "./seo";

// Documents first, then shared object types
export const schemaTypes = [post, category, author, blockContent, seo];
