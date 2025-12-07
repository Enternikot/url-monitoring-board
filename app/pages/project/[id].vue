<template>
  <UContainer>
    <h1 class="text-7xl font-bold text-center mb-10">Proktdetails</h1>
    <h2 class="block text-4xl text-center max-w-1/2 mx-auto">
      {{ project?.project?.name }}
    </h2>
    <div class="flex justify-between items-start mt-15 mb-20 gap-12">
      <div class="h-32 py-8 px-4 bg-zinc-700 rounded-md w-1/2">
        <span class="text-white text-xl"
          >Erstellt am:
          {{
            new Date(project?.project?.created).toLocaleDateString("de")
          }}</span
        >
        <br />
        <span class="text-white text-xl"
          >Zuletzt gecrawlt am:
          {{
            new Date(project?.project?.changed).toLocaleDateString("de")
          }}</span
        >
      </div>
      <div
        class="h-32 py-8 px-4 bg-zinc-700 rounded-md w-1/2 flex items-center justify-between"
      >
        <span class="text-white text-xl">{{ project?.project?.url }}</span>
        <NuxtImg
          :src="project?.project?.thumbnail"
          placeholder="5"
          quality="75"
          :height="96"
          :width="96"
          class="rounded-xl"
        />
      </div>
    </div>
    <div class="flex gap-4 items-center justify-center mb-35">
      <UButton
        class="bg-zinc-800 hover:bg-zinc-600"
        variant="solid"
        size="xl"
        icon="lucide:scan-text"
        @click="startCrawling"
        >Crawling starten</UButton
      >

      <!--
      Leider habe ich es zeitig nicht mehr geschaft, das Formular zum
      überarbeiten/Bearbeiten der Daten zu implementieren.
      -->

      <!-- <UButton
        class="bg-zinc-800 hover:bg-zinc-600"
        variant="solid"
        size="xl"
        icon="lucide:file-pen-line"
        >Projekt bearbeiten</UButton
      > -->
      <UModal>
        <UButton
          class="bg-zinc-300 hover:bg-zinc-200 text-red-700"
          variant="solid"
          size="xl"
          icon="lucide:delete"
          >Projekt löschen</UButton
        >
        <template #content>
          <div class="flex flex-col items-center justify-center p-10 gap-6">
            <UIcon name="lucide:delete" class="text-error" size="32" />
            <span class="text-error font-bold">Projekt wirklich löschen?</span>
            <UButton
              color="error"
              variant="solid"
              size="xl"
              icon="lucide:delete"
              @click="removeProject"
              >löschen</UButton
            >
          </div>
        </template>
      </UModal>
    </div>
    <h1 class="text-5xl font-bold text-center mb-10">Prokthistorie</h1>
    <UAccordion
      :ui="{
        root: `bg-zinc-700 p-4 text-white`,
      }"
      :items="historyItems"
    >
      <template #leading="{ item }">
        <template v-if="!item.isLoading">
          <Icon
            :name="item.icon"
            size="21"
            :class="item.hasChanges ? 'text-yellow-600' : 'text-zinc-400'"
          />
        </template>
        <template v-else>
          <Icon
            name="line-md:loading-loop"
            size="21"
            :class="'text-zinc-400'"
          />
        </template>
      </template>
      <template #trailing="{ item }">
        <template v-if="!item.isLoading">
          <p v-if="item.hasChanges" class="text-yellow-600">
            Änderungen gefunden!
          </p>
          <p v-else class="text-zinc-500">Keine Änderungen</p>
        </template>
      </template>
      <template #content="{ item }">
        <template v-if="!item.isLoading">
          <div class="my-4 ml-4" v-html="item.content"></div>
        </template>
        <template v-else>
          <div class="my-4 ml-4">
            <span class="text-zinc-200">Crawling wird vorbereitet …</span>
          </div>
        </template>
      </template>
    </UAccordion>
  </UContainer>
</template>

<script lang="ts" setup>
const toast = useToast();

const id = useRoute().params.id;

const { data: project, refresh: refreshHistory } = await useFetch(
  `/api/v1/projects/${id}`
);

const historyItems = computed(() => {
  return project.value?.history.map((item) => {
    return {
      icon: item.hasChanges ? "lucide:search-check" : "lucide:search-x",
      label: `${item.show_description} - ${new Date(
        item.created
      ).toLocaleDateString("de")} : ${new Date(item.created).toLocaleTimeString(
        "de"
      )}`,
      isLoading: item.isLoading,
      content: item.description,
      hasChanges: item.hasChanges,
    };
  });
});

const startCrawling = async () => {
  try {
    const res = await $fetch(`/api/v1/crawling/${id}`);

    toast.add({
      title: "Das Crawling wurde erfolgreich gestartet!",
      description:
        "Habe ein moment geduld. Im Hintergrund wird das Ergebniss erstellt…",
      color: "success",
    });
    if (res.status) {
      console.log(res.status);
      refreshHistory();
    }
  } catch (error) {}
};

const removeProject = async () => {
  console.log("hit");
  try {
    const res = await $fetch(`/api/v1/projects/${id}`, {
      method: "DELETE",
    });
    if (res.status) {
      toast.add({
        title: "Success",
        description: "Das Projekt wurde erfolgreich gelöscht!",
        color: "success",
      });
      return navigateTo("/");
    } else {
      toast.add({
        title: "Fehler",
        description: "Das Projekt konnte nicht gelöscht werden.",
        color: "error",
      });
    }
  } catch (error) {
    console.log(error);
  }
};

/*
  Zurzeit die simpleste lösung.
  Der Interval refreshed die Historie alle 2,5 Sekunden.
  Man hätte auch mir Singalen arbeiten können, das wäre die schönere uns sauberere Variante.
  Vor dem gedanken, dass es sich hierbei um ein POC handelt.
  Ist es zum vorstellen/Zeigen aber ausreichend.
  Sollte aber definitiv verbessert werden, da jedes mal die DB angesprochen wird.
*/
const intervalID = ref();
onMounted(() => {
  intervalID.value = setInterval(() => {
    refreshHistory();
  }, 2500);
});
/*
 Wichtig, da sonst der Interval weiterläuft.
 Der Seitenwechsel löscht sonst nicht den Interval.
*/
onUnmounted(() => clearInterval(intervalID.value));
</script>

<style lang="scss"></style>
