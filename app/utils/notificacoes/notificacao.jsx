import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

export async function pedirPermissao() {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
    }

    if (finalStatus !== "granted") {
        alert("Permissão para notificações não foi concedida!");
        return false;
    }

    return true;
}

// Agenda uma notificação para ser disparada de imediato
export async function enviarNotificacao(titulo, corpo) {
    await Notifications.scheduleNotificationAsync({
        content: {
        title: titulo,
        body: corpo,
        sound: "default",
        },
        trigger: null,
    });
}