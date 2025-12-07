<template>
  <UForm
    :schema="schema"
    :state="inputs"
    class="w-full space-y-4 pb-4"
    @submit="handleForm"
  >
    <UFormField required label="Name" name="name">
      <UInput required v-model="inputs.name" class="w-full" />
    </UFormField>

    <UFormField required label="Beschreibung" name="description">
      <UInput required v-model="inputs.description" class="w-full" />
    </UFormField>
    <UFormField required label="URL" name="url">
      <UInput required v-model="inputs.url" class="w-full" />
    </UFormField>
    <UButton
      class="w-full text-center flex items-center justify-center"
      type="submit"
    >
      Anlegen
    </UButton>
  </UForm>
</template>

<script lang="ts" setup>
import type { FormSubmitEvent } from "@nuxt/ui";
import * as z from "zod";
const schema = z.object({
  name: z.string().min(5, "Die Eingabe benötigt mindestens 5 Zeichen"),
  description: z.string().min(10, "Die Eingabe benötigt mindestens 10 Zeichen"),
  url: z.url("Ungültige URL"),
});

type Schema = z.output<typeof schema>;

const inputs = reactive<Partial<Schema>>({
  name: undefined,
  description: undefined,
  url: undefined,
});

const toast = useToast();
const emits = defineEmits(["done"]);
const handleForm = async (_event: FormSubmitEvent<Schema>) => {
  try {
    const res = await $fetch("/api/v1/projects", {
      method: "POST",
      body: inputs,
    });
    if (res[0]?.id) {
      toast.add({
        title: "Success",
        description: "Die URL wurde erfolgreich angelegt.",
        color: "success",
      });
      emits("done", true);
    } else {
      throw createError({
        statusCode: 500,
        statusMessage: "Projekt konnte nicht angelegt werden.",
      });
    }
  } catch (error) {
    emits("done", true);
    toast.add({
      title: "Fehler",
      description:
        "Die URL konnte aus technischen Grünenden nicht angelegt werden. Bitte versuchen Sie es erneut.",
      color: "error",
    });
  }
};
</script>

<style lang="scss"></style>
