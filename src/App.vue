<template>
    <div>
        <router-view></router-view>
    </div>
</template>

<script setup>

</script>

<style>
body{
    @apply bg-gray-100;
}
/* 进度条样式 */
#nprogress .bar {
    background-color:#f4f4f4!important;
    height: 4px !important;
}

::-webkit-scrollbar {
    width: 4px;
    height: 6px;
}

::-webkit-scrollbar-corner {
    display: block;
}

::-webkit-scrollbar-thumb{
    border-radius: 8px;
    background-color: rgba(0, 0, 0, 0.2);
}

::-webkit-scrollbar-thumb,
::-webkit-scrollbar-track {
    background-color: rgba(0, 0, 0, 0.1);
}
</style>