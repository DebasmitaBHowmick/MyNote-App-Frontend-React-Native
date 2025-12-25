import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  card: {
    borderRadius: 22,
    padding: 20,
    marginTop: 18,
  },
  time: {
    fontSize: 12,
    color: "rgba(255,255,255,0.85)",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    marginTop: 10,
  },
  desc: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    marginTop: 6,
    lineHeight: 20,
    width: "85%",
  },
  star: {
    fontSize: 22,
    color: "#cbbd53ff",
  },
  starButton: {
  position: "absolute",
  bottom: 10,
  right: 10,
},

  syncBadge: {
  position: "absolute",
  top: 10,
  right: 10,
  backgroundColor: "rgba(0,0,0,0.35)",
  paddingHorizontal: 8,
  paddingVertical: 2,
  borderRadius: 10,
  zIndex: 10,
},

syncBadgeText: {
  color: "#fff",
  fontSize: 11,
  fontWeight: "600",
},

});

export default styles
