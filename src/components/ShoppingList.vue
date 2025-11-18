<template>

  <v-card class="pa-4" elevation="2">
    <v-text-field
        v-model.number="budget"
        type="number"
        label="Quanto você tem (R$)"
        prefix="R$"
        variant="outlined"
    />

    <v-alert
        :type="statusColor"
        border="start"
        class="mt-3"
    >
      Total atual da compra:
      <strong>R$ {{ total.toFixed(2) }}</strong><br>

      Você ainda tem:
      <strong>R$ {{ remaining.toFixed(2) }}</strong>
    </v-alert>

  </v-card>

  <!-- Adicionar item -->
  <v-card class="pa-4 mt-6" elevation="2">
    <h2 class="text-h6 mb-4">Adicionar Item</h2>

    <v-text-field v-model="newItem.title" label="Nome do item" variant="outlined" />

    <v-text-field
        v-model.number="newItem.qty"
        type="number"
        label="Quantidade"
        variant="outlined"
        class="mt-3"
    />

    <v-text-field
        v-model.number="newItem.price"
        type="number"
        label="Preço unitário (R$)"
        prefix="R$"
        variant="outlined"
        class="mt-3"
    />

    <div class="d-flex justify-center">
      <v-btn class="mt-4" color="primary" @click="addItem">
        Adicionar
      </v-btn>
    </div>

  </v-card>

  <!-- Lista de itens -->
  <v-card class="pa-4 mt-6" elevation="2">
    <h2 class="text-h6 mb-4">Itens da compra</h2>

    <v-list>
      <v-list-item
          v-for="item in tasks"
          :key="item.id"
          class="border-b"
      >
        <div class="d-flex justify-space-between w-100 align-center">

          <!-- Nome + Qtd/Preço -->
          <div>
            <div class="text-subtitle-1">
              <strong>{{ item.title }}</strong>
            </div>
            <div class="text-body-2 text-grey">
              Qtd: {{ item.qty }} — Preço: R$ {{ item.price.toFixed(2) }}
            </div>
          </div>

          <!-- Total do item + Lixeira -->
          <div class="d-flex flex-column align-end">

            <div class="text-subtitle-2 mb-1">
              <strong>R$ {{ (item.qty * item.price).toFixed(2) }}</strong>
            </div>

            <v-btn
                size="small"
                icon
                variant="text"
                color="red"
                @click="removeItem(item.id)"
            >
              <v-icon size="20">mdi-trash-can-outline</v-icon>
            </v-btn>

          </div>

        </div>
      </v-list-item>
    </v-list>

    <div v-if="tasks.length === 0" class="text-center text-grey">
      Nenhum item adicionado ainda.
    </div>
  </v-card>

  <!-- Botão de apoio ao desenvolvedor -->
  <v-card class="pa-4 mt-6 text-center" elevation="2">
    <v-btn
        color="amber"
        size="large"
        block
        rounded="pill"
        disabled
        class="text-caption"
    >
      ⭐ Apoiar o Desenvolvedor (em breve)
    </v-btn>

    <div class="text-grey text-caption mt-2">
      Esta função estará disponível na próxima versão.
    </div>
  </v-card>


</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

const props = defineProps<{
  smartBuyName: string
}>()

watch(() => props.smartBuyName, (novo) => {
  if (novo) {
    newItem.value.title = novo
  }
})


type Item = {
  id: number
  title: string
  qty: number
  price: number
}

// orçamento com memória
const budget = ref<number>(
    Number(localStorage.getItem("smartBuyBudget") || 0)
)

// itens com memória
const tasks = ref<Item[]>(
    JSON.parse(localStorage.getItem("tasksSmartBuy") || "[]")
)

// novo item
const newItem = ref<Item>({
  id: 0,
  title: '',
  qty: 1,
  price: 0,
})

// salvar orçamento
watch(budget, () => {
  localStorage.setItem("smartBuyBudget", String(budget.value))
})

// salvar lista
watch(tasks, () => {
  localStorage.setItem("tasksSmartBuy", JSON.stringify(tasks.value))
}, { deep: true })

// totalizadores
const total = computed(() => tasks.value.reduce((sum, it) => sum + it.qty * it.price, 0))
const remaining = computed(() => budget.value - total.value)

const addItem = () => {
  const title = newItem.value.title.trim()
  if (!title) return

  tasks.value.push({
    id: Date.now(),
    title,
    qty: Number(newItem.value.qty) || 1,
    price: Number(newItem.value.price) || 0,
  })

  newItem.value = { id: 0, title: '', qty: 1, price: 0 }
}

const removeItem = (id: number) => {
  tasks.value = tasks.value.filter((item) => item.id !== id)
}

const statusColor = computed(() => {
  if (budget.value === 0) return 'info'
  if (remaining.value <= 20) return 'error'
  return 'success'
})
</script>

<style scoped>
.border-b {
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}
.border-b {
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}
</style>
