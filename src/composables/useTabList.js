import { ref } from "vue";
import { useRoute, onBeforeRouteUpdate } from "vue-router";
import { useCookies } from "@vueuse/integrations/useCookies";
import { router } from "~/router";

export function useTabList() {
    const route = useRoute();
    const cookies = useCookies();
    const activeTag = ref(route.path);
    const tabList = ref([
        {
            title: "后台首页",
            path: "/"
        }
    ]);

    function initTabList() {
        let tbs = cookies.get("tabList");
        if (tbs) {
            tabList.value = tbs;
        }
    }

    initTabList();

    onBeforeRouteUpdate((to, from) => {
        activeTag.value = to.path;
        addTab({ title: to.meta.title, path: to.path });
        cookies.set("tabList", tabList.value);
    });
    const addTab = tab => {
        let noTab = tabList.value.findIndex(item => item.path === tab.path) == -1;
        if (noTab) {
            tabList.value.push(tab);
        }
    };
    const removeTab = t => {
        let tabs = tabList.value;
        let currentTab = activeTag.value;
        if (currentTab == t) {
            tabs.forEach((item, index) => {
                if (item.path == t) {
                    const nextTab = tabs[index + 1] || tabs[index - 1];
                    if (nextTab) {
                        currentTab = nextTab.path;
                    }
                }
            });
        }
        activeTag.value = currentTab;
        tabList.value = tabList.value.filter(tab => tab.path != t);
        console.log(tabList.value);
        cookies.set("tabList", tabList.value);
    };

    const changeTab = t => {
        console.log(t);
        activeTag.value = t.path;
        router.push(t);
    };

    const handleClose = command => {
        console.log(command);
        switch (command) {
            case "clearAll":
                activeTag.value = "/";
                tabList.value = [
                    {
                        title: "后台首页",
                        path: "/"
                    }
                ];

                break;
            case "clearOther":
                tabList.value = tabList.value.filter(
                    item => item.path == "/" || item.path == activeTag.value
                );
                break;
        }

        cookies.set("tabList", tabList.value);
    };

    return { tabList, activeTag, removeTab, changeTab, handleClose };
}