<template>
  <v-app>
    <v-main class="pa-2">
      <div class="d-flex justify-end mb-2">
        <v-btn
            icon
            @click="toggleTheme"
            :title="isDark ? 'Modo Claro' : 'Modo Escuro'"
        >
          <v-icon>{{ isDark ? 'mdi-white-balance-sunny' : 'mdi-moon-waning-crescent' }}</v-icon>
        </v-btn>
      </div>

      <v-tabs v-model="page" bg-color="deep-purple">
        <v-tab>Smart Buy</v-tab>
        <v-tab>Lista de Compras</v-tab>
      </v-tabs>

      <v-window v-model="page">
        <v-window-item>
          <ShoppingList :smartBuyName="smartBuyName" />
        </v-window-item>

        <v-window-item>
          <Checklist
              :smartBuyName="smartBuyName"
              :page="page"
              @updateSmartBuyName="smartBuyName = $event"
              @updatePage="page = $event"
          />
        </v-window-item>
      </v-window>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import ShoppingList from './components/ShoppingList.vue'
import Checklist from './components/Checklist.vue'
import { useTheme } from 'vuetify'

const theme = useTheme()

// recupera tema salvo
const savedTheme = localStorage.getItem("themeMode")
if (savedTheme) {
  theme.global.name.value = savedTheme
}

// tema atual
const isDark = computed(() => !!theme.global.current.value?.dark)

// alternar tema
const toggleTheme = () => {
  const newTheme = theme.global.name.value === 'dark' ? 'light' : 'dark'
  theme.global.name.value = newTheme
  localStorage.setItem("themeMode", newTheme)
}

// estados globais do app
const smartBuyName = ref("")
const page = ref(0)
</script>
