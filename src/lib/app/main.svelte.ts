import { User } from "firebase/auth";
import { listenForAuth } from "@/lib/auth/service";
import { authentication } from "@/lib/auth/store.svelte";
import { startPlannerTasks, stopPlannerTasks } from "@/lib/planner-task/service";

class App {
    #unSubFromAuth?: () => void;

    // A function that starts the controllers that are used through the application.
    public start() {
        this.#unSubFromAuth = listenForAuth({
            // This sets up the listeners of the planners and tasks to sync with the store.
            authenticatedFn: (user: User) => {
                startPlannerTasks({ userId: user.uid });
            },

            // Unsubscribes the listeners and removes data from store.
            unauthenticatedFn: () => {
                stopPlannerTasks();
            }
        });
    }

    // A function that resets the controllers of the application.
    public stop() {
        stopPlannerTasks();
        this.#unSubFromAuth?.();
        this.#unSubFromAuth = undefined;

        // Auth state is unknown again until the listener is restarted.
        authentication.status = "loading";
    }
}

export const app = new App();
