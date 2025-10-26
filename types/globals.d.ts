export {};

declare global {
  interface UserType {
    name: string;
    email: string;
    id: string;
  }
  interface JournalEntry {
    _id?: string;
    id?: string;
    title: string;
    content: string;
    mood: string;
    date: string;
    userId: string;
  }
}
