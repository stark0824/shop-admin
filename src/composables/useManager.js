import { ref, reactive } from "vue";
import { showModal, toast } from "~/composables/util";
import { useStore } from "vuex";
import { useRouter } from "vue-router";
import { logout, updatepassword } from "~/api/manager";

// 封装修改密码
export function useRePassword() {
    const router = useRouter();
    const store = useStore();
    const formDrawerRef = ref(null);
    const formRef = ref(null);
    const form = reactive({
        oldpassword: "",
        password: "",
        repassword: ""
    });

    const rules = {
        oldpassword: [
            { required: true, message: "旧密码不能为空", trigger: "blur" },
            { min: 3, max: 10, message: "旧密码长度为1-10个字符", trigger: "blur" }
        ],
        password: [
            { required: true, message: "新密码不能为空", trigger: "blur" },
            { min: 3, max: 12, message: "新密码长度为3-12个字符", trigger: "blur" }
        ],
        repassword: [
            { required: true, message: "确认密码不能为空", trigger: "blur" },
            { min: 3, max: 12, message: "确认密码长度为3-12个字符", trigger: "blur" }
        ]
    };

    const onSubmit = () => {
        formRef.value.validate(valid => {
            if (!valid) {
                return false;
            }
            formDrawerRef.value.showLoading();
            updatepassword(form)
                .then(() => {
                    toast("密码修改成功，请重新登录");
                    store.dispatch("logout");
                    router.push("/login");
                })
                .finally(() => {
                    formDrawerRef.value.hideLoading();
                });
        });
    };

    const openRePasswordForm = () => formDrawerRef.value.open();

    return {
        formDrawerRef,
        formRef,
        form,
        rules,
        onSubmit,
        openRePasswordForm
    };
}

// 封装退出登录
export function useLogout() {
    const store = useStore();
    const router = useRouter();
    function handleLogout() {
        showModal("是否确认退出登录？").then(res => {
            logout().finally(() => {
                store.dispatch("logout");
                toast("退出登录成功");
                router.push("/login");
            });
        });
    }

    return { handleLogout };
}