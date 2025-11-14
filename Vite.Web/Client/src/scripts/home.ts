import { createApp } from "vue";
import HelloWorld from "../components/HelloWorld.vue";
import SvgIcon from "../components/shared/SvgIcon.vue";
import 'virtual:svg-icons-register';

const app = createApp({
    components: { HelloWorld, SvgIcon },
}); 

app.mount("#home");