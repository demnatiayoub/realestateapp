import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'property',
  title: 'Property',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
    }),
    defineField({
      name: 'offerType',
      title: 'Offer Type',
      type: 'string',
      options: {
        list: [
          { title: 'Vente', value: 'Vente' },
          { title: 'Location', value: 'Location' },
        ],
      },
    }),
    defineField({
      name: 'propertyType',
      title: 'Property Type',
      type: 'string',
      options: {
        list: [
          { title: 'Appartement', value: 'Appartement' },
          { title: 'Villa', value: 'Villa' },
          { title: 'Bureau', value: 'Bureau' },
          { title: 'Terrain', value: 'Terrain' },
        ],
      },
    }),
    defineField({
      name: 'city',
      title: 'City',
      type: 'string',
    }),
    defineField({
      name: 'location',
      title: 'Location (Address)',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'bedrooms',
      title: 'Bedrooms',
      type: 'number',
    }),
    defineField({
      name: 'bathrooms',
      title: 'Bathrooms',
      type: 'number',
    }),
    defineField({
      name: 'surface',
      title: 'Surface (m²)',
      type: 'number',
    }),
    defineField({
      name: 'amenities',
      title: 'Amenities',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Garage', value: 'Garage' },
          { title: 'Balcon', value: 'Balcon' },
          { title: 'Ascenseur', value: 'Ascenseur' },
          { title: 'Piscine', value: 'Piscine' },
          { title: 'Jardin', value: 'Jardin' },
          { title: 'Sécurité', value: 'Sécurité' },
        ],
      },
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'agent',
      title: 'Agent',
      type: 'reference',
      to: [{ type: 'agent' }],
    }),
    defineField({
      name: 'featured',
      title: 'Featured Property',
      type: 'boolean',
      initialValue: false,
    }),
  ],
});
