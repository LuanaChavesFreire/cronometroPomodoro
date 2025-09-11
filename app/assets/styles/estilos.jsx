import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: '#ebe5afff'
  },
  header: {
    flex: 1,
    width: '100%',
    alignItems: "center",
    justifyContent: "flex-end"
  },
  contador:{
    flex: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  botoes: {
    flex: 1,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 40,
  },
  textHeader: {
    color: '#963f2e',
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  botao: {
    backgroundColor: '#cd9b59',
    padding: 20,
    borderRadius: 50,
    borderWidth: 5,
    borderColor: '#963f2e'
  },
  imgBotao: {
    width: 15,
    height: 15,
    color: '#963f2e'
  }
})

export default styles;
