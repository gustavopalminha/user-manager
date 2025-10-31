export type SessionStatus = 'active' | 'inactive';

export type Session = {
    username: string;
    password: string;
    createdAt: number;
    state: SessionStatus;
};

export type SessionInput = Pick<Session, 'username' | 'password'>;
