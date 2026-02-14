<script setup lang=ts>
import { computed, Fragment } from 'vue';
import { getPeople } from './utilities/metadata';

const people = computed(() => getPeople($slidev))
const { authors, speakers, specialThanks } = people.value

const { short } = defineProps({
    short: {
        type: Boolean,
        default: true
    },
})

console.log(short)
</script>

<template>
    <box v-if="speakers">
        <h3>Speakers</h3>
        <p class="p-5 flex flex-col" v-for="{ name, email } in speakers">
            <span>{{ name }}</span>
            <small v-if="email"><a :href="`mailto:${email}`">{{ email }}</a></small>
        </p>
    </box>
    <box v-if="authors && !short">
        <h3>Slides Authors</h3>
        <p class="p-5 flex flex-col" v-for="{ name, email } in authors">
            <span>{{ name }}</span>
            <small v-if="email"><a :href="`mailto:${email}`">{{ email }}</a></small>
        </p>
    </box>
    <box v-if="specialThanks && !short">
        <h3>Special Thanks To</h3>
        <p class="p-5 flex flex-col" v-for="{ name, email } in specialThanks">
            <span>{{ name }}</span>
            <small v-if="email"><a :href="`mailto:${email}`">{{ email }}</a></small>
        </p>
    </box>
</template>

<style>
box {
    background-color: #ffc500;
    border-radius: 25px;
    padding: 5px;
    margin: 5px;
    
    color: black;

    h3{
        color: black;
    }
    a:hover{
        color: blue!important;
    }
}
</style>