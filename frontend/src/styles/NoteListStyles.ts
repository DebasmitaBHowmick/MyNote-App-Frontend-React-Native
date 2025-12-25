import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    safeArea: {
  flex: 1,
  backgroundColor: "#F8F8F8",
},
container: {
  flex: 1,
  paddingHorizontal: 20,
},

  /* HEADER */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111",
  },
  subtitle: {
    fontSize: 13,
    color: "#888",
    marginTop: 4,
  },

  bell: {
    position: "relative",
  },
  bellText: {
    fontSize: 22,
  },
  badge: {
    position: "absolute",
    right: -6,
    top: -4,
    backgroundColor: "#2E86FF",
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "600",
  },

  /* SEARCH */
  searchBox: {
    marginTop: 20,
    backgroundColor: "#EFEFEF",
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 46,
    justifyContent: "center",
  },
  searchInput: {
    fontSize: 15,
  },

  /* TABS */
  tabs: {
    flexDirection: "row",
    marginTop: 18,
    marginBottom: 10,
  },
  tab: {
    marginRight: 24,
    fontSize: 15,
    color: "#999",
  },
  activeTab: {
    color: "#2E86FF",
    fontWeight: "600",
    borderBottomWidth: 2,
    borderBottomColor: "#2E86FF",
    paddingBottom: 4,
  },

  /* CARD */
  card: {
    borderRadius: 22,
    padding: 20,
    marginTop: 18,
    width: 40,
  },
  time: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    marginTop: 10,
  },
  cardDesc: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    marginTop: 6,
    lineHeight: 20,
    width: "85%",
  },
  star: {
    position: "absolute",
    right: 20,
    top: 20,
    fontSize: 20,
    color: "#fff",
  },

  /* FAB */
  fab: {
    position: "absolute",
    right: 24,
    bottom: 30,
    backgroundColor: "#2E86FF",
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
  fabText: {
    fontSize: 32,
    color: "#fff",
    lineHeight: 36,
  },
});
export default styles;