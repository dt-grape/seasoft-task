export interface Tag {
    text: string;
}

export type RecordType = 'LDAP' | 'Локальная';

export interface Account {
    id: string;
    tags: Tag[];
    type: RecordType;
    login: string;
    password: string | null;
    errors: {
        login: boolean;
        password: boolean;
    };
}
