import { useState } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";
import "./UpdateBanner.css";

/**
 * Floats over the page once a new version has been downloaded. Dismissing it
 * leaves the update to apply on the next launch.
 */
export function UpdateBanner() {
    const {
        needRefresh: [needRefresh, setNeedRefresh],
        updateServiceWorker,
    } = useRegisterSW({ immediate: true });
    const [reloading, setReloading] = useState(false);

    if (!needRefresh) return null;
    return (
        <div className="update-banner" role="status">
            <span>Update available</span>
            <button
                disabled={reloading}
                onClick={() => {
                    setReloading(true);
                    void updateServiceWorker();
                }}
            >
                {reloading ? "Reloading…" : "Reload"}
            </button>
            <button aria-label="Dismiss" onClick={() => setNeedRefresh(false)}>
                ×
            </button>
        </div>
    );
}
