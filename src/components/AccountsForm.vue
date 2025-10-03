<script setup lang="ts">
import { reactive, onMounted } from 'vue';
import { useAccountsStore } from '../../stores/accountsStore.ts';

import { Lightbulb, Eye, Trash } from 'lucide-vue-next';

const store = useAccountsStore();

const tagsInput = reactive<Record<string, string>>({});

const passwordVisible = reactive<Record<string, boolean>>({});

onMounted(() => {
  store.accounts.forEach(account => {
    tagsInput[account.id] = account.tags.map(tag => tag.text).join('; ');
    passwordVisible[account.id] = false;
  });
});

const handleTagsBlur = (accountId: string) => {
  const tagsString = tagsInput[accountId] || '';
  const parsedTags = store.parseTags(tagsString);
  store.updateAccount(accountId, 'tags', parsedTags);
};

const handleTypeChange = (accountId: string) => {
  store.validateAndSave(accountId);
};

const togglePassword = (accountId: string) => {
  passwordVisible[accountId] = !passwordVisible[accountId];
};
</script>

<template>
  <div class="accounts-form">
    <div class="header">
      <h2>Учетные записи</h2>
      <button @click="store.addAccount()" class="add-btn">+</button>
    </div>

    <div class="hint">
      <span class="hint-icon">
        <Lightbulb />
      </span>
      Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;
    </div>

    <div class="accounts-list">
      <div class="field-labels">
        <span class="label label-tags">Метка</span>
        <span class="label label-type">Тип записи</span>
        <span class="label label-login">Логин</span>
        <span class="label label-password">Пароль</span>
      </div>

      <div
          v-for="account in store.accounts"
          :key="account.id"
          class="account-row"
      >
        <input
            v-model="tagsInput[account.id]"
            type="text"
            placeholder="Значение"
            maxlength="50"
            class="field field-tags"
            @blur="handleTagsBlur(account.id)"
        />

        <select
            v-model="account.type"
            class="field field-type"
            @change="handleTypeChange(account.id)"
        >
          <option value="Локальная">Локальная</option>
          <option value="LDAP">LDAP</option>
        </select>

        <input
            v-model="account.login"
            type="text"
            placeholder="Значение"
            maxlength="100"
            class="field field-login"
            :class="{ error: account.errors.login }"
            @blur="store.validateAndSave(account.id)"
        />

        <div class="password-container">
          <input
              v-if="account.type === 'Локальная'"
              :type="passwordVisible[account.id] ? 'text' : 'password'"
              v-model="account.password"
              placeholder="Значение"
              maxlength="100"
              class="field field-password"
              :class="{ error: account.errors.password }"
              @blur="store.validateAndSave(account.id)"
          />
          <button
              v-if="account.type === 'Локальная'"
              type="button"
              class="toggle-password"
              @click="togglePassword(account.id)"
          >
            <Eye />
          </button>
        </div>

        <button
            @click="store.deleteAccount(account.id)"
            class="delete-btn"
        >
          <Trash />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.accounts-form {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header h2 {
  margin: 0;
  font-size: 24px;
}

.add-btn {
  width: 40px;
  height: 40px;
  border-radius: 4px;
  border: 1px solid #ccc;
  background: white;
  font-size: 24px;
  cursor: pointer;
  transition: background 0.2s;
}

.add-btn:hover {
  background: #f0f0f0;
}

.hint {
  background: #e3f2fd;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #1976d2;
}

.hint-icon {
  font-size: 18px;
}

.accounts-list {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 16px;
}

.field-labels {
  display: grid;
  grid-template-columns: 2fr 1.5fr 1.5fr 1.5fr 40px;
  gap: 12px;
  margin-bottom: 12px;
  font-weight: 600;
  font-size: 14px;
  color: #666;
}

.account-row {
  display: grid;
  grid-template-columns: 2fr 1.5fr 1.5fr 1.5fr 40px;
  gap: 12px;
  margin-bottom: 12px;
  align-items: center;
}

.field {
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.field:focus {
  outline: none;
  border-color: #1976d2;
}

.field.error {
  border-color: #d32f2f;
  background: #ffebee;
}

.field-type {
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
  background: white;
  cursor: pointer;
}

.password-container {
  position: relative;
  display: flex;
  align-items: center;
}

.toggle-password {
  position: absolute;
  right: 4px;
  background: none;
  cursor: pointer;
  font-size: 18px;
  padding: 4px;
  border: 1px solid #ccc;
  border-radius: 4px;
  transition: background 0.2s;
}

.delete-btn {
  width: 36px;
  height: 36px;
  border: 1px solid #ccc;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 18px;
  transition: background 0.2s;
}

.toggle-password:hover {
  background: #f0f0f0;
}

.delete-btn:hover {
  background: #ffebee;
}
</style>