<template>
  <v-container>
    <!-- Campo de adicionar item -->
    <v-text-field
        v-model="newItem"
        label="Adicionar item"
        clearable
        @keyup.enter="addItem"
        class="mb-4"
    />

    <v-list>
      <v-list-item
          v-for="task in tasks"
          :key="task.id"
          class="align-center"
      >
        <!-- PREPEND (checkbox + nome juntos) -->
        <template #prepend>
          <div class="d-flex align-center">
            <v-checkbox
                v-model="task.checked"
                color="green"
                hide-details
                class="mr-2"
            />

            <span
                :class="['text-left', task.checked ? 'text-decoration-line-through' : '']"
            >
              {{ task.title }}
            </span>
          </div>
        </template>

        <!-- APPEND -->
        <template #append>

          <!-- Botão Smart -->
          <v-btn
              size="small"
              color="green"
              rounded="pill"
              variant="flat"
              class="mr-2"
              @click="enviarParaSmartBuy(task)"
          >
            Smart!
          </v-btn>

          <!-- Lixeira -->
          <v-btn
              icon
              color="red"
              size="small"
              @click="removeItem(task.id)"
          >
            <v-icon>mdi-delete</v-icon>
          </v-btn>

        </template>

      </v-list-item>
    </v-list>

  </v-container>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

// Props recebidas do App.vue
const props = defineProps<{
  smartBuyName: string,
  page: number
}>()

// Eventos que o componente emite
const emit = defineEmits(['updateSmartBuyName', 'updatePage'])

// Carregar lista da memória
const tasks = ref(
    JSON.parse(localStorage.getItem("tasksChecklist") || "[]")
)

const newItem = ref("")

// Salvar automaticamente
watch(tasks, () => {
  localStorage.setItem("tasksChecklist", JSON.stringify(tasks.value))
}, { deep: true })

// Adicionar item
const addItem = () => {
  if (!newItem.value.trim()) return

  tasks.value.push({
    id: Date.now(),
    title: newItem.value,
    checked: false
  })

  newItem.value = ""
}

// Remover item
const removeItem = (id: number) => {
  tasks.value = tasks.value.filter(task => task.id !== id)
}

// ENVIAR PARA SMART BUY
const enviarParaSmartBuy = (task: any) => {
  task.checked = true

  // Aqui está o SEGREDO — emitimos eventos para o App.vue
  emit('updateSmartBuyName', task.title)
  emit('updatePage', 0)           // vai para a aba SmartBuy
}
</script>

<style scoped>
.text-decoration-line-through {
  text-decoration: line-through;
}
</style>
