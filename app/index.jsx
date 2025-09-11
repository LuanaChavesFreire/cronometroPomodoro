import { Text, View, TouchableOpacity, Image } from "react-native";
import { useEffect } from "react";
import styles from "./assets/styles/estilos";
import { usePomodoro } from "./utils/cronometro/cronometro";
import { pedirPermissao } from "./utils/notificacoes/notificacao";

export default function Index() {
  const { Cronometro, start, pause, stop } = usePomodoro();

  useEffect(() => {
    pedirPermissao();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.textHeader}>Seu Cronometro Pomodoro</Text>
      </View>

      <View style={styles.contador}>
        <Cronometro />
      </View>

      <View style={styles.botoes}>
        <TouchableOpacity style={styles.botao} onPress={start}>
          <Image
            source={require("./assets/imgs_icons/toque.png")}
            style={styles.imgBotao}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={stop}>
          <Image
            source={require("./assets/imgs_icons/botao_parada.png")}
            style={styles.imgBotao}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}
