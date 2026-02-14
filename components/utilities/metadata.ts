export type Person = { name: string; email?: string };

export type PeopleCollaborated = {
  speakers: Person[];
  authors: Person[];
  specialThanks: Person[];
};

export const getTitle = ($slidev: unknown): string => $slidev.configs.title;

export const getDescription = ($slidev: unknown): string =>
  $slidev.configs.description;

export const getPeople = ($slidev: unknown): PeopleCollaborated => {
  return {
    authors: $slidev.configs.author
      ?.split(",")
      .map((i: string) => i.trim())
      .map((i: string) => i.match(/^([^<>]+[^ ]) ?(?:<(.*)>)?$/))
      .map((i: string[]) => ({ name: i[1], email: i[2] })),
    speakers: $slidev.configs.speakers
      ?.split(",")
      .map((i: string) => i.trim())
      .map((i: string) => i.match(/^([^<>]+[^ ]) ?(?:<(.*)>)?$/))
      .map((i: string[]) => ({ name: i[1], email: i[2] })),
    specialThanks: $slidev.configs.specialThanks
      ?.split(",")
      .map((i: string) => i.trim())
      .map((i: string) => i.match(/^([^<>]+[^ ]) ?(?:<(.*)>)?$/))
      .map((i: string[]) => ({ name: i[1], email: i[2] })),
  };
};
