export interface Contact {
  email: string;
  phone: string;
}

/** Driven port: any way of getting a message to a customer. */
export interface MessageChannel {
  name: string;
  send(to: Contact, message: string): Promise<void>;
}
