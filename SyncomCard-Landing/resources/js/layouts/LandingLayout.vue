<script setup lang="ts">
import SiteFooter from '@/components/landing/SiteFooter.vue';
import SiteHeader from '@/components/landing/SiteHeader.vue';
import '../../css/landing.css';
</script>

<template>
    <div class="site-shell">
        <SiteHeader />
        <slot />
        <SiteFooter />
    </div>
</template>
