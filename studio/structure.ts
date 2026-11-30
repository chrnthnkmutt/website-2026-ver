import type { StructureResolver } from 'sanity/structure';

const singleton = (S: any, id: string, title: string) =>
  S.listItem().title(title).id(id).child(S.document().schemaType(id).documentId(id));

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      singleton(S, 'profile', 'Profile'),
      singleton(S, 'about', 'About'),
      S.divider(),
      S.documentTypeListItem('experience').title('Experience & education'),
      S.documentTypeListItem('project').title('Projects'),
      S.documentTypeListItem('publication').title('Publications & talks'),
      S.documentTypeListItem('post').title('Blog posts'),
    ]);
