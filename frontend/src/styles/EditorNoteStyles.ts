import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  headerBtn: {
    fontSize: 22,
    color: "#111",
  },
  deleteBtn: {
    fontSize: 14,
    color: "#E74C3C",
    fontWeight: "600",
  },

  titleInput: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111",
    marginTop: 20,
  },

  contentInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
    marginTop: 20,
    lineHeight: 24,
  },

  footer: {
    paddingVertical: 12,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    color: "#999",
  },
});
export default styles;