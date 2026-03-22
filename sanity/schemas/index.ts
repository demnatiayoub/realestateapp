import { type SchemaTypeDefinition } from 'sanity';
import property from './property';
import agent from './agent';
import blogPost from './blogPost';
import menuItem from './menuItem';
import contact from './contact';

export const schemaTypes: SchemaTypeDefinition[] = [
  property,
  agent,
  blogPost,
  menuItem,
  contact,
];
