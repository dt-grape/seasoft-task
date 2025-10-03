import {defineStore} from "pinia";
import {ref} from "vue";
import type {Account, RecordType, Tag} from "../types";

export const useAccountsStore = defineStore("accounts", () => {
    const accounts = ref<Account[]>([]);

    const loadingFromStorage = () => {
        const stored = localStorage.getItem("accounts");
        if (stored) {
            try {
                accounts.value = JSON.parse(stored);
            } catch (e) {
                console.error(e);
            }
        }
    };

    const saveToStorage = () => {
        localStorage.setItem("accounts", JSON.stringify(accounts.value));
    };

    const addAccount = () => {
        const newAccount: Account = {
            id: Date.now().toString(),
            tags: [],
            type: "Локальная",
            login: "",
            password: "",
            errors: {
                login: false,
                password: false,
            }
        };
        accounts.value.push(newAccount);
    };

    const deleteAccount = (id: string) => {
        accounts.value = accounts.value.filter((account) => account.id !== id);
        saveToStorage();
    };

    const updateAccount = (id: string, field: keyof Account, value: any) => {
        const account = accounts.value.find((account) => account.id === id);
        if (account) {
            (account as any)[field] = value;

            if (field == "type" && value === "LDAP") {
                account.password = null;
                account.errors.password = false;
            }

            saveToStorage();
        }
    };

   const validateAndSave = (id: string) => {
       const account = accounts.value.find((account) => account.id === id);
       if (!account) return;

       let isValid = true;

       if (!account.login || account.login.trim() === "") {
           account.errors.login = true;
           isValid = false;
       } else {
           account.errors.login = false;
       }

       if (account.type === 'Локальная') {
           if (!account.password || account.password.trim() === '') {
               account.errors.password = true;
               isValid = false;
           } else {
               account.errors.password = false;
           }
       }

       if (isValid) {
           saveToStorage();
       }
   };

    const parseTags = (tagsString: string): Tag[] => {
        if (!tagsString.trim()) return [];

        return tagsString
            .split(';')
            .map(tag => tag.trim())
            .filter(tag => tag !== '')
            .map(tag => ({ text: tag }));
    };

    loadingFromStorage();

    return {
        accounts,
        addAccount,
        deleteAccount,
        updateAccount,
        validateAndSave,
        parseTags
    }
});