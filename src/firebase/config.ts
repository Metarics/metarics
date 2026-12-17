export function getFirebaseConfig() {
    const config = {
        apiKey: import.meta.env.PUBLIC_FIREBASE_API_KEY,
        authDomain: import.meta.env.PUBLIC_FIREBASE_AUTH_DOMAIN,
        projectId: import.meta.env.PUBLIC_FIREBASE_PROJECT_ID,
        storageBucket: import.meta.env.PUBLIC_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: import.meta.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
        appId: import.meta.env.PUBLIC_FIREBASE_APP_ID,
    };
    const missing = Object.entries({
        PUBLIC_FIREBASE_API_KEY: config.apiKey,
        PUBLIC_FIREBASE_AUTH_DOMAIN: config.authDomain,
        PUBLIC_FIREBASE_PROJECT_ID: config.projectId,
        PUBLIC_FIREBASE_STORAGE_BUCKET: config.storageBucket,
        PUBLIC_FIREBASE_MESSAGING_SENDER_ID: config.messagingSenderId,
        PUBLIC_FIREBASE_APP_ID: config.appId,
    })
        .filter(([, value]) => !value)
        .map(([name]) => name);
    if (missing.length > 0) {
        throw new Error(`Missing Firebase configuration: ${missing.join(", ")}`);
    }
    return config;
}

export function getFirebaseProjectId() {
    const projectId = import.meta.env.PUBLIC_FIREBASE_PROJECT_ID;
    if (!projectId) {
        throw new Error("Missing Firebase configuration: PUBLIC_FIREBASE_PROJECT_ID");
    }
    return projectId;
}
