import { type SchemaTypeDefinition } from 'sanity';
import property from './property';
import agent from './agent';
import blogPost from './blogPost';
import menuItem from './menuItem';

export const schemaTypes: SchemaTypeDefinition[] = [
  property,
  agent,
  blogPost,
  menuItem,
];
