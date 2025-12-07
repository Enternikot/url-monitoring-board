<template>
  <div>
    <div class="w-full flex items-center justify-center mt-10 mb-20">
      <UModal
        v-model:open="isCreateModalOpen"
        :close="{
          color: 'primary',
          variant: 'outline',
          class: 'rounded-full',
        }"
      >
        <UButton
          class=""
          variant="solid"
          size="xl"
          leadingIcon="lucide:monitor-up"
          @click="toggleModal"
          >Projekt anlegen</UButton
        >
        <template #content>
          <div class="pt-10 p-4">
            <UIcon name="lucide:monitor-up" size="32" class="mx-auto w-full" />
            <h2 class="text-center text-xl font-bold mt-3 mb-2">
              Projekt anlegen
            </h2>
            <p class="text-center text-md mb-10">
              Strikethrough align device blur star slice rectangle.
            </p>
            <FormCreateProject @done="handleFormSubmit" />
          </div>
        </template>
      </UModal>
    </div>

    <UContainer>
      <UPageGrid v-if="projects != undefined">
        <UPageCard
          v-for="(project, i) in projects"
          :key="i"
          :title="project.name"
          :description="project.description"
          :to="`/project/${project.id}`"
        >
          <NuxtImg
            class="w-full object-cover"
            :src="project.thumbnail"
            :width="120"
            :height="120"
            :placeholder="5"
            :quality="75"
          />
        </UPageCard>
      </UPageGrid>
      <span v-else>Keine Projekte gefunden!</span>
    </UContainer>
  </div>
</template>

<script lang="ts" setup>
const { data: projects, refresh: projectRefresh } = await useFetch(
  "/api/v1/projects"
);
const isCreateModalOpen = ref(false);

const toggleModal = () => {
  isCreateModalOpen.value = true;
  console.log(isCreateModalOpen.value);
};

const handleFormSubmit = () => {
  isCreateModalOpen.value = false;
  projectRefresh();
};
</script>

<style lang="scss"></style>
