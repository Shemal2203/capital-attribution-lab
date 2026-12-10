(() => {
  "use strict";

  const SEED_DATA = {"seed": 2203, "base_mean": 1050.0, "n_units": 120, "n_zones": 12, "n_titles": 15, "n_weeks": 26, "displacement_rate": 0.45, "true_title_effects": {"TTL-01": -302.2246, "TTL-02": -259.4679, "TTL-03": -204.2624, "TTL-04": -179.3924, "TTL-05": -133.2175, "TTL-06": -79.3366, "TTL-07": -32.675, "TTL-08": 0.7494, "TTL-09": 32.8296, "TTL-10": 82.1946, "TTL-11": 129.2066, "TTL-12": 164.7476, "TTL-13": 222.7747, "TTL-14": 266.8555, "TTL-15": 291.2185}, "true_zone_effects": {"ZN-01": -296.5636, "ZN-02": -237.1687, "ZN-03": -187.4011, "ZN-04": -130.541, "ZN-05": -76.1955, "ZN-06": -15.4265, "ZN-07": 12.5271, "ZN-08": 69.8129, "ZN-09": 142.3489, "ZN-10": 188.1125, "ZN-11": 245.1851, "ZN-12": 285.3098}, "units": [{"unit_id": "U-001", "title_id": "TTL-01", "title_name": "Dragon Vault", "zone_id": "ZN-01", "zone_name": "Back Alcove", "true_title_effect": -302.2246, "true_zone_effect": -296.5636, "avg_weekly_win": 449.64, "first_half_avg": 486.87, "second_half_avg": 412.41, "persistence_ratio": 0.8471}, {"unit_id": "U-002", "title_id": "TTL-03", "title_name": "Emerald Reels", "zone_id": "ZN-02", "zone_name": "Service Corridor", "true_title_effect": -204.2624, "true_zone_effect": -237.1687, "avg_weekly_win": 597.08, "first_half_avg": 632.0, "second_half_avg": 562.15, "persistence_ratio": 0.8895}, {"unit_id": "U-003", "title_id": "TTL-05", "title_name": "Royal Keno", "zone_id": "ZN-03", "zone_name": "North Perimeter", "true_title_effect": -133.2175, "true_zone_effect": -187.4011, "avg_weekly_win": 723.4, "first_half_avg": 765.19, "second_half_avg": 681.6, "persistence_ratio": 0.8908}, {"unit_id": "U-004", "title_id": "TTL-07", "title_name": "Neon Pulse", "zone_id": "ZN-04", "zone_name": "Side Mezzanine", "true_title_effect": -32.675, "true_zone_effect": -130.541, "avg_weekly_win": 886.56, "first_half_avg": 925.54, "second_half_avg": 847.58, "persistence_ratio": 0.9158}, {"unit_id": "U-005", "title_id": "TTL-09", "title_name": "Apex Multiplier", "zone_id": "ZN-05", "zone_name": "West Lounge", "true_title_effect": 32.8296, "true_zone_effect": -76.1955, "avg_weekly_win": 1007.65, "first_half_avg": 1035.67, "second_half_avg": 979.63, "persistence_ratio": 0.9459}, {"unit_id": "U-006", "title_id": "TTL-11", "title_name": "Lotus Cascade", "zone_id": "ZN-06", "zone_name": "East Wing", "true_title_effect": 129.2066, "true_zone_effect": -15.4265, "avg_weekly_win": 1169.84, "first_half_avg": 1205.68, "second_half_avg": 1134.0, "persistence_ratio": 0.9405}, {"unit_id": "U-007", "title_id": "TTL-13", "title_name": "Copper Classic", "zone_id": "ZN-07", "zone_name": "Center Island", "true_title_effect": 222.7747, "true_zone_effect": 12.5271, "avg_weekly_win": 1273.29, "first_half_avg": 1306.01, "second_half_avg": 1240.57, "persistence_ratio": 0.9499}, {"unit_id": "U-008", "title_id": "TTL-15", "title_name": "Starburst Trio", "zone_id": "ZN-08", "zone_name": "Bar Adjacency", "true_title_effect": 291.2185, "true_zone_effect": 69.8129, "avg_weekly_win": 1405.72, "first_half_avg": 1433.05, "second_half_avg": 1378.39, "persistence_ratio": 0.9619}, {"unit_id": "U-009", "title_id": "TTL-02", "title_name": "Gold Horizon", "zone_id": "ZN-09", "zone_name": "High-Traffic Crosswalk", "true_title_effect": -259.4679, "true_zone_effect": 142.3489, "avg_weekly_win": 943.38, "first_half_avg": 988.29, "second_half_avg": 898.48, "persistence_ratio": 0.9091}, {"unit_id": "U-010", "title_id": "TTL-04", "title_name": "Thunder Link", "zone_id": "ZN-10", "zone_name": "Main Promenade", "true_title_effect": -179.3924, "true_zone_effect": 188.1125, "avg_weekly_win": 1059.37, "first_half_avg": 1081.44, "second_half_avg": 1037.3, "persistence_ratio": 0.9592}, {"unit_id": "U-011", "title_id": "TTL-06", "title_name": "Ruby Spin", "zone_id": "ZN-11", "zone_name": "VIP Rotunda", "true_title_effect": -79.3366, "true_zone_effect": 245.1851, "avg_weekly_win": 1212.25, "first_half_avg": 1234.88, "second_half_avg": 1189.61, "persistence_ratio": 0.9633}, {"unit_id": "U-012", "title_id": "TTL-08", "title_name": "Crimson Stack", "zone_id": "ZN-12", "zone_name": "Grand Entrance", "true_title_effect": 0.7494, "true_zone_effect": 285.3098, "avg_weekly_win": 1327.53, "first_half_avg": 1362.4, "second_half_avg": 1292.66, "persistence_ratio": 0.9488}, {"unit_id": "U-013", "title_id": "TTL-02", "title_name": "Gold Horizon", "zone_id": "ZN-01", "zone_name": "Back Alcove", "true_title_effect": -259.4679, "true_zone_effect": -296.5636, "avg_weekly_win": 498.84, "first_half_avg": 530.72, "second_half_avg": 466.97, "persistence_ratio": 0.8799}, {"unit_id": "U-014", "title_id": "TTL-04", "title_name": "Thunder Link", "zone_id": "ZN-02", "zone_name": "Service Corridor", "true_title_effect": -179.3924, "true_zone_effect": -237.1687, "avg_weekly_win": 621.07, "first_half_avg": 648.58, "second_half_avg": 593.56, "persistence_ratio": 0.9152}, {"unit_id": "U-015", "title_id": "TTL-06", "title_name": "Ruby Spin", "zone_id": "ZN-03", "zone_name": "North Perimeter", "true_title_effect": -79.3366, "true_zone_effect": -187.4011, "avg_weekly_win": 773.3, "first_half_avg": 797.55, "second_half_avg": 749.05, "persistence_ratio": 0.9392}, {"unit_id": "U-016", "title_id": "TTL-08", "title_name": "Crimson Stack", "zone_id": "ZN-04", "zone_name": "Side Mezzanine", "true_title_effect": 0.7494, "true_zone_effect": -130.541, "avg_weekly_win": 919.6, "first_half_avg": 950.74, "second_half_avg": 888.46, "persistence_ratio": 0.9345}, {"unit_id": "U-017", "title_id": "TTL-10", "title_name": "Silver Wheel", "zone_id": "ZN-05", "zone_name": "West Lounge", "true_title_effect": 82.1946, "true_zone_effect": -76.1955, "avg_weekly_win": 1062.41, "first_half_avg": 1093.7, "second_half_avg": 1031.12, "persistence_ratio": 0.9428}, {"unit_id": "U-018", "title_id": "TTL-12", "title_name": "Summit Jackpot", "zone_id": "ZN-06", "zone_name": "East Wing", "true_title_effect": 164.7476, "true_zone_effect": -15.4265, "avg_weekly_win": 1200.03, "first_half_avg": 1222.91, "second_half_avg": 1177.14, "persistence_ratio": 0.9626}, {"unit_id": "U-019", "title_id": "TTL-14", "title_name": "Vortex 777", "zone_id": "ZN-07", "zone_name": "Center Island", "true_title_effect": 266.8555, "true_zone_effect": 12.5271, "avg_weekly_win": 1331.12, "first_half_avg": 1374.44, "second_half_avg": 1287.8, "persistence_ratio": 0.937}, {"unit_id": "U-020", "title_id": "TTL-01", "title_name": "Dragon Vault", "zone_id": "ZN-08", "zone_name": "Bar Adjacency", "true_title_effect": -302.2246, "true_zone_effect": 69.8129, "avg_weekly_win": 827.55, "first_half_avg": 869.74, "second_half_avg": 785.37, "persistence_ratio": 0.903}, {"unit_id": "U-021", "title_id": "TTL-03", "title_name": "Emerald Reels", "zone_id": "ZN-09", "zone_name": "High-Traffic Crosswalk", "true_title_effect": -204.2624, "true_zone_effect": 142.3489, "avg_weekly_win": 995.46, "first_half_avg": 1029.48, "second_half_avg": 961.44, "persistence_ratio": 0.9339}, {"unit_id": "U-022", "title_id": "TTL-05", "title_name": "Royal Keno", "zone_id": "ZN-10", "zone_name": "Main Promenade", "true_title_effect": -133.2175, "true_zone_effect": 188.1125, "avg_weekly_win": 1097.09, "first_half_avg": 1130.63, "second_half_avg": 1063.54, "persistence_ratio": 0.9407}, {"unit_id": "U-023", "title_id": "TTL-07", "title_name": "Neon Pulse", "zone_id": "ZN-11", "zone_name": "VIP Rotunda", "true_title_effect": -32.675, "true_zone_effect": 245.1851, "avg_weekly_win": 1253.95, "first_half_avg": 1291.35, "second_half_avg": 1216.55, "persistence_ratio": 0.9421}, {"unit_id": "U-024", "title_id": "TTL-09", "title_name": "Apex Multiplier", "zone_id": "ZN-12", "zone_name": "Grand Entrance", "true_title_effect": 32.8296, "true_zone_effect": 285.3098, "avg_weekly_win": 1371.82, "first_half_avg": 1411.67, "second_half_avg": 1331.97, "persistence_ratio": 0.9435}, {"unit_id": "U-025", "title_id": "TTL-03", "title_name": "Emerald Reels", "zone_id": "ZN-01", "zone_name": "Back Alcove", "true_title_effect": -204.2624, "true_zone_effect": -296.5636, "avg_weekly_win": 542.43, "first_half_avg": 580.0, "second_half_avg": 504.87, "persistence_ratio": 0.8705}, {"unit_id": "U-026", "title_id": "TTL-05", "title_name": "Royal Keno", "zone_id": "ZN-02", "zone_name": "Service Corridor", "true_title_effect": -133.2175, "true_zone_effect": -237.1687, "avg_weekly_win": 671.72, "first_half_avg": 709.79, "second_half_avg": 633.65, "persistence_ratio": 0.8927}, {"unit_id": "U-027", "title_id": "TTL-07", "title_name": "Neon Pulse", "zone_id": "ZN-03", "zone_name": "North Perimeter", "true_title_effect": -32.675, "true_zone_effect": -187.4011, "avg_weekly_win": 830.19, "first_half_avg": 867.04, "second_half_avg": 793.33, "persistence_ratio": 0.915}, {"unit_id": "U-028", "title_id": "TTL-09", "title_name": "Apex Multiplier", "zone_id": "ZN-04", "zone_name": "Side Mezzanine", "true_title_effect": 32.8296, "true_zone_effect": -130.541, "avg_weekly_win": 949.05, "first_half_avg": 989.25, "second_half_avg": 908.84, "persistence_ratio": 0.9187}, {"unit_id": "U-029", "title_id": "TTL-11", "title_name": "Lotus Cascade", "zone_id": "ZN-05", "zone_name": "West Lounge", "true_title_effect": 129.2066, "true_zone_effect": -76.1955, "avg_weekly_win": 1093.39, "first_half_avg": 1126.75, "second_half_avg": 1060.02, "persistence_ratio": 0.9408}, {"unit_id": "U-030", "title_id": "TTL-13", "title_name": "Copper Classic", "zone_id": "ZN-06", "zone_name": "East Wing", "true_title_effect": 222.7747, "true_zone_effect": -15.4265, "avg_weekly_win": 1262.05, "first_half_avg": 1299.24, "second_half_avg": 1224.86, "persistence_ratio": 0.9428}, {"unit_id": "U-031", "title_id": "TTL-15", "title_name": "Starburst Trio", "zone_id": "ZN-07", "zone_name": "Center Island", "true_title_effect": 291.2185, "true_zone_effect": 12.5271, "avg_weekly_win": 1343.71, "first_half_avg": 1384.42, "second_half_avg": 1303.0, "persistence_ratio": 0.9412}, {"unit_id": "U-032", "title_id": "TTL-02", "title_name": "Gold Horizon", "zone_id": "ZN-08", "zone_name": "Bar Adjacency", "true_title_effect": -259.4679, "true_zone_effect": 69.8129, "avg_weekly_win": 857.37, "first_half_avg": 892.93, "second_half_avg": 821.82, "persistence_ratio": 0.9204}, {"unit_id": "U-033", "title_id": "TTL-04", "title_name": "Thunder Link", "zone_id": "ZN-09", "zone_name": "High-Traffic Crosswalk", "true_title_effect": -179.3924, "true_zone_effect": 142.3489, "avg_weekly_win": 1015.19, "first_half_avg": 1066.19, "second_half_avg": 964.19, "persistence_ratio": 0.9043}, {"unit_id": "U-034", "title_id": "TTL-06", "title_name": "Ruby Spin", "zone_id": "ZN-10", "zone_name": "Main Promenade", "true_title_effect": -79.3366, "true_zone_effect": 188.1125, "avg_weekly_win": 1156.92, "first_half_avg": 1192.43, "second_half_avg": 1121.41, "persistence_ratio": 0.9404}, {"unit_id": "U-035", "title_id": "TTL-08", "title_name": "Crimson Stack", "zone_id": "ZN-11", "zone_name": "VIP Rotunda", "true_title_effect": 0.7494, "true_zone_effect": 245.1851, "avg_weekly_win": 1298.1, "first_half_avg": 1348.96, "second_half_avg": 1247.23, "persistence_ratio": 0.9246}, {"unit_id": "U-036", "title_id": "TTL-10", "title_name": "Silver Wheel", "zone_id": "ZN-12", "zone_name": "Grand Entrance", "true_title_effect": 82.1946, "true_zone_effect": 285.3098, "avg_weekly_win": 1417.5, "first_half_avg": 1443.11, "second_half_avg": 1391.89, "persistence_ratio": 0.9645}, {"unit_id": "U-037", "title_id": "TTL-04", "title_name": "Thunder Link", "zone_id": "ZN-01", "zone_name": "Back Alcove", "true_title_effect": -179.3924, "true_zone_effect": -296.5636, "avg_weekly_win": 583.12, "first_half_avg": 627.66, "second_half_avg": 538.58, "persistence_ratio": 0.8581}, {"unit_id": "U-038", "title_id": "TTL-06", "title_name": "Ruby Spin", "zone_id": "ZN-02", "zone_name": "Service Corridor", "true_title_effect": -79.3366, "true_zone_effect": -237.1687, "avg_weekly_win": 737.02, "first_half_avg": 776.11, "second_half_avg": 697.93, "persistence_ratio": 0.8993}, {"unit_id": "U-039", "title_id": "TTL-08", "title_name": "Crimson Stack", "zone_id": "ZN-03", "zone_name": "North Perimeter", "true_title_effect": 0.7494, "true_zone_effect": -187.4011, "avg_weekly_win": 862.98, "first_half_avg": 905.8, "second_half_avg": 820.15, "persistence_ratio": 0.9054}, {"unit_id": "U-040", "title_id": "TTL-10", "title_name": "Silver Wheel", "zone_id": "ZN-04", "zone_name": "Side Mezzanine", "true_title_effect": 82.1946, "true_zone_effect": -130.541, "avg_weekly_win": 995.84, "first_half_avg": 1021.98, "second_half_avg": 969.71, "persistence_ratio": 0.9489}, {"unit_id": "U-041", "title_id": "TTL-12", "title_name": "Summit Jackpot", "zone_id": "ZN-05", "zone_name": "West Lounge", "true_title_effect": 164.7476, "true_zone_effect": -76.1955, "avg_weekly_win": 1135.86, "first_half_avg": 1174.7, "second_half_avg": 1097.02, "persistence_ratio": 0.9339}, {"unit_id": "U-042", "title_id": "TTL-14", "title_name": "Vortex 777", "zone_id": "ZN-06", "zone_name": "East Wing", "true_title_effect": 266.8555, "true_zone_effect": -15.4265, "avg_weekly_win": 1316.49, "first_half_avg": 1338.24, "second_half_avg": 1294.74, "persistence_ratio": 0.9675}, {"unit_id": "U-043", "title_id": "TTL-01", "title_name": "Dragon Vault", "zone_id": "ZN-07", "zone_name": "Center Island", "true_title_effect": -302.2246, "true_zone_effect": 12.5271, "avg_weekly_win": 755.5, "first_half_avg": 792.08, "second_half_avg": 718.92, "persistence_ratio": 0.9076}, {"unit_id": "U-044", "title_id": "TTL-03", "title_name": "Emerald Reels", "zone_id": "ZN-08", "zone_name": "Bar Adjacency", "true_title_effect": -204.2624, "true_zone_effect": 69.8129, "avg_weekly_win": 911.5, "first_half_avg": 954.37, "second_half_avg": 868.64, "persistence_ratio": 0.9102}, {"unit_id": "U-045", "title_id": "TTL-05", "title_name": "Royal Keno", "zone_id": "ZN-09", "zone_name": "High-Traffic Crosswalk", "true_title_effect": -133.2175, "true_zone_effect": 142.3489, "avg_weekly_win": 1056.9, "first_half_avg": 1092.72, "second_half_avg": 1021.08, "persistence_ratio": 0.9344}, {"unit_id": "U-046", "title_id": "TTL-07", "title_name": "Neon Pulse", "zone_id": "ZN-10", "zone_name": "Main Promenade", "true_title_effect": -32.675, "true_zone_effect": 188.1125, "avg_weekly_win": 1204.96, "first_half_avg": 1239.38, "second_half_avg": 1170.53, "persistence_ratio": 0.9444}, {"unit_id": "U-047", "title_id": "TTL-09", "title_name": "Apex Multiplier", "zone_id": "ZN-11", "zone_name": "VIP Rotunda", "true_title_effect": 32.8296, "true_zone_effect": 245.1851, "avg_weekly_win": 1325.39, "first_half_avg": 1351.6, "second_half_avg": 1299.18, "persistence_ratio": 0.9612}, {"unit_id": "U-048", "title_id": "TTL-11", "title_name": "Lotus Cascade", "zone_id": "ZN-12", "zone_name": "Grand Entrance", "true_title_effect": 129.2066, "true_zone_effect": 285.3098, "avg_weekly_win": 1471.43, "first_half_avg": 1492.14, "second_half_avg": 1450.71, "persistence_ratio": 0.9722}, {"unit_id": "U-049", "title_id": "TTL-05", "title_name": "Royal Keno", "zone_id": "ZN-01", "zone_name": "Back Alcove", "true_title_effect": -133.2175, "true_zone_effect": -296.5636, "avg_weekly_win": 626.83, "first_half_avg": 676.11, "second_half_avg": 577.55, "persistence_ratio": 0.8542}, {"unit_id": "U-050", "title_id": "TTL-07", "title_name": "Neon Pulse", "zone_id": "ZN-02", "zone_name": "Service Corridor", "true_title_effect": -32.675, "true_zone_effect": -237.1687, "avg_weekly_win": 771.86, "first_half_avg": 796.12, "second_half_avg": 747.6, "persistence_ratio": 0.9391}, {"unit_id": "U-051", "title_id": "TTL-09", "title_name": "Apex Multiplier", "zone_id": "ZN-03", "zone_name": "North Perimeter", "true_title_effect": 32.8296, "true_zone_effect": -187.4011, "avg_weekly_win": 904.05, "first_half_avg": 948.49, "second_half_avg": 859.6, "persistence_ratio": 0.9063}, {"unit_id": "U-052", "title_id": "TTL-11", "title_name": "Lotus Cascade", "zone_id": "ZN-04", "zone_name": "Side Mezzanine", "true_title_effect": 129.2066, "true_zone_effect": -130.541, "avg_weekly_win": 1049.84, "first_half_avg": 1088.02, "second_half_avg": 1011.65, "persistence_ratio": 0.9298}, {"unit_id": "U-053", "title_id": "TTL-13", "title_name": "Copper Classic", "zone_id": "ZN-05", "zone_name": "West Lounge", "true_title_effect": 222.7747, "true_zone_effect": -76.1955, "avg_weekly_win": 1197.59, "first_half_avg": 1241.14, "second_half_avg": 1154.03, "persistence_ratio": 0.9298}, {"unit_id": "U-054", "title_id": "TTL-15", "title_name": "Starburst Trio", "zone_id": "ZN-06", "zone_name": "East Wing", "true_title_effect": 291.2185, "true_zone_effect": -15.4265, "avg_weekly_win": 1313.51, "first_half_avg": 1354.84, "second_half_avg": 1272.17, "persistence_ratio": 0.939}, {"unit_id": "U-055", "title_id": "TTL-02", "title_name": "Gold Horizon", "zone_id": "ZN-07", "zone_name": "Center Island", "true_title_effect": -259.4679, "true_zone_effect": 12.5271, "avg_weekly_win": 813.0, "first_half_avg": 868.98, "second_half_avg": 757.02, "persistence_ratio": 0.8712}, {"unit_id": "U-056", "title_id": "TTL-04", "title_name": "Thunder Link", "zone_id": "ZN-08", "zone_name": "Bar Adjacency", "true_title_effect": -179.3924, "true_zone_effect": 69.8129, "avg_weekly_win": 947.53, "first_half_avg": 993.46, "second_half_avg": 901.6, "persistence_ratio": 0.9075}, {"unit_id": "U-057", "title_id": "TTL-06", "title_name": "Ruby Spin", "zone_id": "ZN-09", "zone_name": "High-Traffic Crosswalk", "true_title_effect": -79.3366, "true_zone_effect": 142.3489, "avg_weekly_win": 1117.49, "first_half_avg": 1148.57, "second_half_avg": 1086.4, "persistence_ratio": 0.9459}, {"unit_id": "U-058", "title_id": "TTL-08", "title_name": "Crimson Stack", "zone_id": "ZN-10", "zone_name": "Main Promenade", "true_title_effect": 0.7494, "true_zone_effect": 188.1125, "avg_weekly_win": 1233.37, "first_half_avg": 1266.29, "second_half_avg": 1200.46, "persistence_ratio": 0.948}, {"unit_id": "U-059", "title_id": "TTL-10", "title_name": "Silver Wheel", "zone_id": "ZN-11", "zone_name": "VIP Rotunda", "true_title_effect": 82.1946, "true_zone_effect": 245.1851, "avg_weekly_win": 1381.08, "first_half_avg": 1413.08, "second_half_avg": 1349.07, "persistence_ratio": 0.9547}, {"unit_id": "U-060", "title_id": "TTL-12", "title_name": "Summit Jackpot", "zone_id": "ZN-12", "zone_name": "Grand Entrance", "true_title_effect": 164.7476, "true_zone_effect": 285.3098, "avg_weekly_win": 1504.81, "first_half_avg": 1544.57, "second_half_avg": 1465.06, "persistence_ratio": 0.9485}, {"unit_id": "U-061", "title_id": "TTL-06", "title_name": "Ruby Spin", "zone_id": "ZN-01", "zone_name": "Back Alcove", "true_title_effect": -79.3366, "true_zone_effect": -296.5636, "avg_weekly_win": 685.1, "first_half_avg": 714.83, "second_half_avg": 655.38, "persistence_ratio": 0.9168}, {"unit_id": "U-062", "title_id": "TTL-08", "title_name": "Crimson Stack", "zone_id": "ZN-02", "zone_name": "Service Corridor", "true_title_effect": 0.7494, "true_zone_effect": -237.1687, "avg_weekly_win": 810.76, "first_half_avg": 841.76, "second_half_avg": 779.77, "persistence_ratio": 0.9264}, {"unit_id": "U-063", "title_id": "TTL-10", "title_name": "Silver Wheel", "zone_id": "ZN-03", "zone_name": "North Perimeter", "true_title_effect": 82.1946, "true_zone_effect": -187.4011, "avg_weekly_win": 951.12, "first_half_avg": 993.09, "second_half_avg": 909.15, "persistence_ratio": 0.9155}, {"unit_id": "U-064", "title_id": "TTL-12", "title_name": "Summit Jackpot", "zone_id": "ZN-04", "zone_name": "Side Mezzanine", "true_title_effect": 164.7476, "true_zone_effect": -130.541, "avg_weekly_win": 1097.64, "first_half_avg": 1129.93, "second_half_avg": 1065.36, "persistence_ratio": 0.9429}, {"unit_id": "U-065", "title_id": "TTL-14", "title_name": "Vortex 777", "zone_id": "ZN-05", "zone_name": "West Lounge", "true_title_effect": 266.8555, "true_zone_effect": -76.1955, "avg_weekly_win": 1233.59, "first_half_avg": 1259.84, "second_half_avg": 1207.33, "persistence_ratio": 0.9583}, {"unit_id": "U-066", "title_id": "TTL-01", "title_name": "Dragon Vault", "zone_id": "ZN-06", "zone_name": "East Wing", "true_title_effect": -302.2246, "true_zone_effect": -15.4265, "avg_weekly_win": 717.89, "first_half_avg": 753.34, "second_half_avg": 682.45, "persistence_ratio": 0.9059}, {"unit_id": "U-067", "title_id": "TTL-03", "title_name": "Emerald Reels", "zone_id": "ZN-07", "zone_name": "Center Island", "true_title_effect": -204.2624, "true_zone_effect": 12.5271, "avg_weekly_win": 870.92, "first_half_avg": 905.73, "second_half_avg": 836.1, "persistence_ratio": 0.9231}, {"unit_id": "U-068", "title_id": "TTL-05", "title_name": "Royal Keno", "zone_id": "ZN-08", "zone_name": "Bar Adjacency", "true_title_effect": -133.2175, "true_zone_effect": 69.8129, "avg_weekly_win": 987.35, "first_half_avg": 1025.81, "second_half_avg": 948.89, "persistence_ratio": 0.925}, {"unit_id": "U-069", "title_id": "TTL-07", "title_name": "Neon Pulse", "zone_id": "ZN-09", "zone_name": "High-Traffic Crosswalk", "true_title_effect": -32.675, "true_zone_effect": 142.3489, "avg_weekly_win": 1160.63, "first_half_avg": 1183.01, "second_half_avg": 1138.24, "persistence_ratio": 0.9622}, {"unit_id": "U-070", "title_id": "TTL-09", "title_name": "Apex Multiplier", "zone_id": "ZN-10", "zone_name": "Main Promenade", "true_title_effect": 32.8296, "true_zone_effect": 188.1125, "avg_weekly_win": 1272.38, "first_half_avg": 1313.48, "second_half_avg": 1231.29, "persistence_ratio": 0.9374}, {"unit_id": "U-071", "title_id": "TTL-11", "title_name": "Lotus Cascade", "zone_id": "ZN-11", "zone_name": "VIP Rotunda", "true_title_effect": 129.2066, "true_zone_effect": 245.1851, "avg_weekly_win": 1423.22, "first_half_avg": 1464.25, "second_half_avg": 1382.2, "persistence_ratio": 0.944}, {"unit_id": "U-072", "title_id": "TTL-13", "title_name": "Copper Classic", "zone_id": "ZN-12", "zone_name": "Grand Entrance", "true_title_effect": 222.7747, "true_zone_effect": 285.3098, "avg_weekly_win": 1561.89, "first_half_avg": 1581.49, "second_half_avg": 1542.29, "persistence_ratio": 0.9752}, {"unit_id": "U-073", "title_id": "TTL-07", "title_name": "Neon Pulse", "zone_id": "ZN-01", "zone_name": "Back Alcove", "true_title_effect": -32.675, "true_zone_effect": -296.5636, "avg_weekly_win": 717.22, "first_half_avg": 741.05, "second_half_avg": 693.39, "persistence_ratio": 0.9357}, {"unit_id": "U-074", "title_id": "TTL-09", "title_name": "Apex Multiplier", "zone_id": "ZN-02", "zone_name": "Service Corridor", "true_title_effect": 32.8296, "true_zone_effect": -237.1687, "avg_weekly_win": 845.57, "first_half_avg": 874.45, "second_half_avg": 816.69, "persistence_ratio": 0.9339}, {"unit_id": "U-075", "title_id": "TTL-11", "title_name": "Lotus Cascade", "zone_id": "ZN-03", "zone_name": "North Perimeter", "true_title_effect": 129.2066, "true_zone_effect": -187.4011, "avg_weekly_win": 997.93, "first_half_avg": 1044.72, "second_half_avg": 951.14, "persistence_ratio": 0.9104}, {"unit_id": "U-076", "title_id": "TTL-13", "title_name": "Copper Classic", "zone_id": "ZN-04", "zone_name": "Side Mezzanine", "true_title_effect": 222.7747, "true_zone_effect": -130.541, "avg_weekly_win": 1152.52, "first_half_avg": 1196.2, "second_half_avg": 1108.84, "persistence_ratio": 0.927}, {"unit_id": "U-077", "title_id": "TTL-15", "title_name": "Starburst Trio", "zone_id": "ZN-05", "zone_name": "West Lounge", "true_title_effect": 291.2185, "true_zone_effect": -76.1955, "avg_weekly_win": 1254.17, "first_half_avg": 1287.56, "second_half_avg": 1220.78, "persistence_ratio": 0.9481}, {"unit_id": "U-078", "title_id": "TTL-02", "title_name": "Gold Horizon", "zone_id": "ZN-06", "zone_name": "East Wing", "true_title_effect": -259.4679, "true_zone_effect": -15.4265, "avg_weekly_win": 781.01, "first_half_avg": 811.22, "second_half_avg": 750.8, "persistence_ratio": 0.9255}, {"unit_id": "U-079", "title_id": "TTL-04", "title_name": "Thunder Link", "zone_id": "ZN-07", "zone_name": "Center Island", "true_title_effect": -179.3924, "true_zone_effect": 12.5271, "avg_weekly_win": 877.77, "first_half_avg": 920.79, "second_half_avg": 834.75, "persistence_ratio": 0.9066}, {"unit_id": "U-080", "title_id": "TTL-06", "title_name": "Ruby Spin", "zone_id": "ZN-08", "zone_name": "Bar Adjacency", "true_title_effect": -79.3366, "true_zone_effect": 69.8129, "avg_weekly_win": 1028.07, "first_half_avg": 1069.62, "second_half_avg": 986.51, "persistence_ratio": 0.9223}, {"unit_id": "U-081", "title_id": "TTL-08", "title_name": "Crimson Stack", "zone_id": "ZN-09", "zone_name": "High-Traffic Crosswalk", "true_title_effect": 0.7494, "true_zone_effect": 142.3489, "avg_weekly_win": 1193.6, "first_half_avg": 1222.89, "second_half_avg": 1164.31, "persistence_ratio": 0.9521}, {"unit_id": "U-082", "title_id": "TTL-10", "title_name": "Silver Wheel", "zone_id": "ZN-10", "zone_name": "Main Promenade", "true_title_effect": 82.1946, "true_zone_effect": 188.1125, "avg_weekly_win": 1318.68, "first_half_avg": 1351.86, "second_half_avg": 1285.51, "persistence_ratio": 0.9509}, {"unit_id": "U-083", "title_id": "TTL-12", "title_name": "Summit Jackpot", "zone_id": "ZN-11", "zone_name": "VIP Rotunda", "true_title_effect": 164.7476, "true_zone_effect": 245.1851, "avg_weekly_win": 1464.41, "first_half_avg": 1500.1, "second_half_avg": 1428.72, "persistence_ratio": 0.9524}, {"unit_id": "U-084", "title_id": "TTL-14", "title_name": "Vortex 777", "zone_id": "ZN-12", "zone_name": "Grand Entrance", "true_title_effect": 266.8555, "true_zone_effect": 285.3098, "avg_weekly_win": 1599.51, "first_half_avg": 1636.83, "second_half_avg": 1562.18, "persistence_ratio": 0.9544}, {"unit_id": "U-085", "title_id": "TTL-08", "title_name": "Crimson Stack", "zone_id": "ZN-01", "zone_name": "Back Alcove", "true_title_effect": 0.7494, "true_zone_effect": -296.5636, "avg_weekly_win": 755.76, "first_half_avg": 789.75, "second_half_avg": 721.77, "persistence_ratio": 0.9139}, {"unit_id": "U-086", "title_id": "TTL-10", "title_name": "Silver Wheel", "zone_id": "ZN-02", "zone_name": "Service Corridor", "true_title_effect": 82.1946, "true_zone_effect": -237.1687, "avg_weekly_win": 903.59, "first_half_avg": 924.83, "second_half_avg": 882.34, "persistence_ratio": 0.9541}, {"unit_id": "U-087", "title_id": "TTL-12", "title_name": "Summit Jackpot", "zone_id": "ZN-03", "zone_name": "North Perimeter", "true_title_effect": 164.7476, "true_zone_effect": -187.4011, "avg_weekly_win": 1026.69, "first_half_avg": 1060.86, "second_half_avg": 992.53, "persistence_ratio": 0.9356}, {"unit_id": "U-088", "title_id": "TTL-14", "title_name": "Vortex 777", "zone_id": "ZN-04", "zone_name": "Side Mezzanine", "true_title_effect": 266.8555, "true_zone_effect": -130.541, "avg_weekly_win": 1164.8, "first_half_avg": 1198.7, "second_half_avg": 1130.91, "persistence_ratio": 0.9434}, {"unit_id": "U-089", "title_id": "TTL-01", "title_name": "Dragon Vault", "zone_id": "ZN-05", "zone_name": "West Lounge", "true_title_effect": -302.2246, "true_zone_effect": -76.1955, "avg_weekly_win": 662.87, "first_half_avg": 696.22, "second_half_avg": 629.53, "persistence_ratio": 0.9042}, {"unit_id": "U-090", "title_id": "TTL-03", "title_name": "Emerald Reels", "zone_id": "ZN-06", "zone_name": "East Wing", "true_title_effect": -204.2624, "true_zone_effect": -15.4265, "avg_weekly_win": 840.87, "first_half_avg": 874.49, "second_half_avg": 807.24, "persistence_ratio": 0.9231}, {"unit_id": "U-091", "title_id": "TTL-05", "title_name": "Royal Keno", "zone_id": "ZN-07", "zone_name": "Center Island", "true_title_effect": -133.2175, "true_zone_effect": 12.5271, "avg_weekly_win": 933.59, "first_half_avg": 960.55, "second_half_avg": 906.63, "persistence_ratio": 0.9439}, {"unit_id": "U-092", "title_id": "TTL-07", "title_name": "Neon Pulse", "zone_id": "ZN-08", "zone_name": "Bar Adjacency", "true_title_effect": -32.675, "true_zone_effect": 69.8129, "avg_weekly_win": 1084.4, "first_half_avg": 1110.93, "second_half_avg": 1057.88, "persistence_ratio": 0.9523}, {"unit_id": "U-093", "title_id": "TTL-09", "title_name": "Apex Multiplier", "zone_id": "ZN-09", "zone_name": "High-Traffic Crosswalk", "true_title_effect": 32.8296, "true_zone_effect": 142.3489, "avg_weekly_win": 1223.65, "first_half_avg": 1254.05, "second_half_avg": 1193.25, "persistence_ratio": 0.9515}, {"unit_id": "U-094", "title_id": "TTL-11", "title_name": "Lotus Cascade", "zone_id": "ZN-10", "zone_name": "Main Promenade", "true_title_effect": 129.2066, "true_zone_effect": 188.1125, "avg_weekly_win": 1360.81, "first_half_avg": 1403.39, "second_half_avg": 1318.23, "persistence_ratio": 0.9393}, {"unit_id": "U-095", "title_id": "TTL-13", "title_name": "Copper Classic", "zone_id": "ZN-11", "zone_name": "VIP Rotunda", "true_title_effect": 222.7747, "true_zone_effect": 245.1851, "avg_weekly_win": 1509.26, "first_half_avg": 1547.95, "second_half_avg": 1470.56, "persistence_ratio": 0.95}, {"unit_id": "U-096", "title_id": "TTL-15", "title_name": "Starburst Trio", "zone_id": "ZN-12", "zone_name": "Grand Entrance", "true_title_effect": 291.2185, "true_zone_effect": 285.3098, "avg_weekly_win": 1639.78, "first_half_avg": 1679.62, "second_half_avg": 1599.94, "persistence_ratio": 0.9526}, {"unit_id": "U-097", "title_id": "TTL-09", "title_name": "Apex Multiplier", "zone_id": "ZN-01", "zone_name": "Back Alcove", "true_title_effect": 32.8296, "true_zone_effect": -296.5636, "avg_weekly_win": 788.72, "first_half_avg": 815.59, "second_half_avg": 761.84, "persistence_ratio": 0.9341}, {"unit_id": "U-098", "title_id": "TTL-11", "title_name": "Lotus Cascade", "zone_id": "ZN-02", "zone_name": "Service Corridor", "true_title_effect": 129.2066, "true_zone_effect": -237.1687, "avg_weekly_win": 945.55, "first_half_avg": 987.61, "second_half_avg": 903.48, "persistence_ratio": 0.9148}, {"unit_id": "U-099", "title_id": "TTL-13", "title_name": "Copper Classic", "zone_id": "ZN-03", "zone_name": "North Perimeter", "true_title_effect": 222.7747, "true_zone_effect": -187.4011, "avg_weekly_win": 1088.01, "first_half_avg": 1123.12, "second_half_avg": 1052.9, "persistence_ratio": 0.9375}, {"unit_id": "U-100", "title_id": "TTL-15", "title_name": "Starburst Trio", "zone_id": "ZN-04", "zone_name": "Side Mezzanine", "true_title_effect": 291.2185, "true_zone_effect": -130.541, "avg_weekly_win": 1203.06, "first_half_avg": 1236.03, "second_half_avg": 1170.08, "persistence_ratio": 0.9466}, {"unit_id": "U-101", "title_id": "TTL-02", "title_name": "Gold Horizon", "zone_id": "ZN-05", "zone_name": "West Lounge", "true_title_effect": -259.4679, "true_zone_effect": -76.1955, "avg_weekly_win": 707.97, "first_half_avg": 759.46, "second_half_avg": 656.48, "persistence_ratio": 0.8644}, {"unit_id": "U-102", "title_id": "TTL-04", "title_name": "Thunder Link", "zone_id": "ZN-06", "zone_name": "East Wing", "true_title_effect": -179.3924, "true_zone_effect": -15.4265, "avg_weekly_win": 863.21, "first_half_avg": 901.03, "second_half_avg": 825.39, "persistence_ratio": 0.9161}, {"unit_id": "U-103", "title_id": "TTL-06", "title_name": "Ruby Spin", "zone_id": "ZN-07", "zone_name": "Center Island", "true_title_effect": -79.3366, "true_zone_effect": 12.5271, "avg_weekly_win": 981.58, "first_half_avg": 1011.52, "second_half_avg": 951.65, "persistence_ratio": 0.9408}, {"unit_id": "U-104", "title_id": "TTL-08", "title_name": "Crimson Stack", "zone_id": "ZN-08", "zone_name": "Bar Adjacency", "true_title_effect": 0.7494, "true_zone_effect": 69.8129, "avg_weekly_win": 1116.46, "first_half_avg": 1159.15, "second_half_avg": 1073.78, "persistence_ratio": 0.9264}, {"unit_id": "U-105", "title_id": "TTL-10", "title_name": "Silver Wheel", "zone_id": "ZN-09", "zone_name": "High-Traffic Crosswalk", "true_title_effect": 82.1946, "true_zone_effect": 142.3489, "avg_weekly_win": 1274.83, "first_half_avg": 1301.73, "second_half_avg": 1247.92, "persistence_ratio": 0.9587}, {"unit_id": "U-106", "title_id": "TTL-12", "title_name": "Summit Jackpot", "zone_id": "ZN-10", "zone_name": "Main Promenade", "true_title_effect": 164.7476, "true_zone_effect": 188.1125, "avg_weekly_win": 1402.95, "first_half_avg": 1438.67, "second_half_avg": 1367.23, "persistence_ratio": 0.9503}, {"unit_id": "U-107", "title_id": "TTL-14", "title_name": "Vortex 777", "zone_id": "ZN-11", "zone_name": "VIP Rotunda", "true_title_effect": 266.8555, "true_zone_effect": 245.1851, "avg_weekly_win": 1555.81, "first_half_avg": 1588.84, "second_half_avg": 1522.79, "persistence_ratio": 0.9584}, {"unit_id": "U-108", "title_id": "TTL-01", "title_name": "Dragon Vault", "zone_id": "ZN-12", "zone_name": "Grand Entrance", "true_title_effect": -302.2246, "true_zone_effect": 285.3098, "avg_weekly_win": 1036.3, "first_half_avg": 1077.64, "second_half_avg": 994.95, "persistence_ratio": 0.9233}, {"unit_id": "U-109", "title_id": "TTL-10", "title_name": "Silver Wheel", "zone_id": "ZN-01", "zone_name": "Back Alcove", "true_title_effect": 82.1946, "true_zone_effect": -296.5636, "avg_weekly_win": 832.21, "first_half_avg": 865.43, "second_half_avg": 798.99, "persistence_ratio": 0.9232}, {"unit_id": "U-110", "title_id": "TTL-12", "title_name": "Summit Jackpot", "zone_id": "ZN-02", "zone_name": "Service Corridor", "true_title_effect": 164.7476, "true_zone_effect": -237.1687, "avg_weekly_win": 975.75, "first_half_avg": 1012.91, "second_half_avg": 938.58, "persistence_ratio": 0.9266}, {"unit_id": "U-111", "title_id": "TTL-14", "title_name": "Vortex 777", "zone_id": "ZN-03", "zone_name": "North Perimeter", "true_title_effect": 266.8555, "true_zone_effect": -187.4011, "avg_weekly_win": 1137.93, "first_half_avg": 1180.06, "second_half_avg": 1095.81, "persistence_ratio": 0.9286}, {"unit_id": "U-112", "title_id": "TTL-01", "title_name": "Dragon Vault", "zone_id": "ZN-04", "zone_name": "Side Mezzanine", "true_title_effect": -302.2246, "true_zone_effect": -130.541, "avg_weekly_win": 614.63, "first_half_avg": 650.13, "second_half_avg": 579.12, "persistence_ratio": 0.8908}, {"unit_id": "U-113", "title_id": "TTL-03", "title_name": "Emerald Reels", "zone_id": "ZN-05", "zone_name": "West Lounge", "true_title_effect": -204.2624, "true_zone_effect": -76.1955, "avg_weekly_win": 759.25, "first_half_avg": 800.14, "second_half_avg": 718.37, "persistence_ratio": 0.8978}, {"unit_id": "U-114", "title_id": "TTL-05", "title_name": "Royal Keno", "zone_id": "ZN-06", "zone_name": "East Wing", "true_title_effect": -133.2175, "true_zone_effect": -15.4265, "avg_weekly_win": 903.46, "first_half_avg": 942.73, "second_half_avg": 864.18, "persistence_ratio": 0.9167}, {"unit_id": "U-115", "title_id": "TTL-07", "title_name": "Neon Pulse", "zone_id": "ZN-07", "zone_name": "Center Island", "true_title_effect": -32.675, "true_zone_effect": 12.5271, "avg_weekly_win": 1021.86, "first_half_avg": 1058.24, "second_half_avg": 985.48, "persistence_ratio": 0.9312}, {"unit_id": "U-116", "title_id": "TTL-09", "title_name": "Apex Multiplier", "zone_id": "ZN-08", "zone_name": "Bar Adjacency", "true_title_effect": 32.8296, "true_zone_effect": 69.8129, "avg_weekly_win": 1159.36, "first_half_avg": 1192.02, "second_half_avg": 1126.71, "persistence_ratio": 0.9452}, {"unit_id": "U-117", "title_id": "TTL-11", "title_name": "Lotus Cascade", "zone_id": "ZN-09", "zone_name": "High-Traffic Crosswalk", "true_title_effect": 129.2066, "true_zone_effect": 142.3489, "avg_weekly_win": 1326.26, "first_half_avg": 1365.44, "second_half_avg": 1287.07, "persistence_ratio": 0.9426}, {"unit_id": "U-118", "title_id": "TTL-13", "title_name": "Copper Classic", "zone_id": "ZN-10", "zone_name": "Main Promenade", "true_title_effect": 222.7747, "true_zone_effect": 188.1125, "avg_weekly_win": 1458.23, "first_half_avg": 1490.29, "second_half_avg": 1426.17, "persistence_ratio": 0.957}, {"unit_id": "U-119", "title_id": "TTL-15", "title_name": "Starburst Trio", "zone_id": "ZN-11", "zone_name": "VIP Rotunda", "true_title_effect": 291.2185, "true_zone_effect": 245.1851, "avg_weekly_win": 1587.85, "first_half_avg": 1628.65, "second_half_avg": 1547.04, "persistence_ratio": 0.9499}, {"unit_id": "U-120", "title_id": "TTL-02", "title_name": "Gold Horizon", "zone_id": "ZN-12", "zone_name": "Grand Entrance", "true_title_effect": -259.4679, "true_zone_effect": 285.3098, "avg_weekly_win": 1079.13, "first_half_avg": 1121.15, "second_half_avg": 1037.12, "persistence_ratio": 0.925}], "expected": {"title_r": 0.9999, "zone_r": 0.9999, "quadrant_counts": {"RETAIN_EXPAND": 27, "MOVE_TEST": 31, "RECONFIGURE_REPLACE": 33, "TEST_BEFORE_REPLACE": 29}, "naive_roi": -36.4, "attr_roi": 451.2, "capex_saved": 205632.0, "naive_capex": 227232.0, "attr_capex": 21600.0, "post_audit_ratio": 1.0}};

  const QUAD_META = {
    RETAIN_EXPAND: {
      label: "Retain & Expand",
      short: "RETAIN",
      color: "#38d39f",
      action: "Protect placement & evaluate measured title expansion",
    },
    MOVE_TEST: {
      label: "Move Test First",
      short: "MOVE TEST",
      color: "#22c1c3",
      action: "Strong title constrained by weak zone — relocate ($1.2k) before capex",
    },
    RECONFIGURE_REPLACE: {
      label: "Reconfigure / Replace",
      short: "RECONFIG/REPL",
      color: "#e5b45b",
      action: "Proven strong bank — reconfigure math/denom first, replace only if net NPV clears",
    },
    TEST_BEFORE_REPLACE: {
      label: "Test Before Replace",
      short: "TEST FIRST",
      color: "#f25f5c",
      action: "Confounded weak/weak — run cheap test move/reconfig before cabinet spend",
    },
  };

  const TITLE_NAMES = [
    "Dragon Vault", "Gold Horizon", "Emerald Reels", "Thunder Link", "Royal Keno",
    "Ruby Spin", "Neon Pulse", "Crimson Stack", "Apex Multiplier", "Silver Wheel",
    "Lotus Cascade", "Summit Jackpot", "Copper Classic", "Vortex 777", "Starburst Trio",
  ];
  const ZONE_NAMES = [
    "Back Alcove", "Service Corridor", "North Perimeter", "Side Mezzanine",
    "West Lounge", "East Wing", "Center Island", "Bar Adjacency",
    "High-Traffic Crosswalk", "Main Promenade", "VIP Rotunda", "Grand Entrance",
  ];

  const state = {
    quadFilter: "ALL",
    highlightNaive: true,
    cabinetCapex: 18936,
    displacementPct: 45,
    moveCost: 1200,
    naiveCutPct: 10,
    seed: 2203,
    selectedUnitId: null,
  };

  function mulberry32(seed) {
    let t = seed >>> 0;
    return function () {
      t += 0x6d2b79f5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gaussianPair(rng) {
    const u1 = Math.max(1e-12, rng());
    const u2 = rng();
    const mag = Math.sqrt(-2.0 * Math.log(u1));
    return [
      mag * Math.cos(2.0 * Math.PI * u2),
      mag * Math.sin(2.0 * Math.PI * u2),
    ];
  }

  function centered(arr) {
    const m = arr.reduce((a, b) => a + b, 0) / arr.length;
    return arr.map((x) => x - m);
  }

  function generateFloor(seed) {
    if (seed === 2203 && SEED_DATA) {
      return SEED_DATA;
    }
    const rng = mulberry32(seed);
    const nUnits = 120;
    const nZones = 12;
    const nTitles = 15;
    const nWeeks = 26;
    const baseMean = 1050.0;

    const rawTitles = Array.from({ length: nTitles }, (_, i) =>
      -290.0 + (605.0 * i) / (nTitles - 1) + (rng() * 28.0 - 14.0)
    );
    const rawZones = Array.from({ length: nZones }, (_, j) =>
      -275.0 + (580.0 * j) / (nZones - 1) + (rng() * 28.0 - 14.0)
    );
    const titleVals = centered(rawTitles);
    const zoneVals = centered(rawZones);

    const trueTitleEffects = {};
    for (let i = 0; i < nTitles; i++) {
      trueTitleEffects[`TTL-${String(i + 1).padStart(2, "0")}`] = Number(titleVals[i].toFixed(4));
    }
    const trueZoneEffects = {};
    for (let j = 0; j < nZones; j++) {
      trueZoneEffects[`ZN-${String(j + 1).padStart(2, "0")}`] = Number(zoneVals[j].toFixed(4));
    }

    const units = [];
    const halfCut = nWeeks / 2;
    for (let uIdx = 0; uIdx < nUnits; uIdx++) {
      const zIdx = uIdx % nZones;
      const slot = Math.floor(uIdx / nZones);
      const tIdx = (slot + zIdx * 2) % nTitles;
      const tid = `TTL-${String(tIdx + 1).padStart(2, "0")}`;
      const zid = `ZN-${String(zIdx + 1).padStart(2, "0")}`;
      const te = trueTitleEffects[tid];
      const ze = trueZoneEffects[zid];

      let h1Sum = 0;
      let h2Sum = 0;
      for (let w = 0; w < nWeeks; w++) {
        const tauW = 55.0 * Math.sin((2.0 * Math.PI * w) / nWeeks);
        const [z] = gaussianPair(rng);
        const val = Math.max(80.0, baseMean + te + ze + tauW + z * 36.0);
        if (w < halfCut) h1Sum += val;
        else h2Sum += val;
      }
      const h1Avg = h1Sum / halfCut;
      const h2Avg = h2Sum / halfCut;
      const avgWin = (h1Sum + h2Sum) / nWeeks;
      units.push({
        unit_id: `U-${String(uIdx + 1).padStart(3, "0")}`,
        title_id: tid,
        title_name: TITLE_NAMES[tIdx % TITLE_NAMES.length],
        zone_id: zid,
        zone_name: ZONE_NAMES[zIdx % ZONE_NAMES.length],
        true_title_effect: te,
        true_zone_effect: ze,
        avg_weekly_win: Number(avgWin.toFixed(2)),
        first_half_avg: Number(h1Avg.toFixed(2)),
        second_half_avg: Number(h2Avg.toFixed(2)),
        persistence_ratio: Number((h2Avg / Math.max(h1Avg, 1.0)).toFixed(4)),
      });
    }

    return {
      seed,
      base_mean: baseMean,
      n_units: nUnits,
      n_zones: nZones,
      n_titles: nTitles,
      n_weeks: nWeeks,
      true_title_effects: trueTitleEffects,
      true_zone_effects: trueZoneEffects,
      units,
    };
  }

  function pearson(xs, ys) {
    const n = xs.length;
    if (n < 2) return 0;
    const mx = xs.reduce((a, b) => a + b, 0) / n;
    const my = ys.reduce((a, b) => a + b, 0) / n;
    let num = 0;
    let dx = 0;
    let dy = 0;
    for (let i = 0; i < n; i++) {
      const a = xs[i] - mx;
      const b = ys[i] - my;
      num += a * b;
      dx += a * a;
      dy += b * b;
    }
    if (dx <= 1e-12 || dy <= 1e-12) return 0;
    return num / (Math.sqrt(dx) * Math.sqrt(dy));
  }

  function classifyQuadrant(te, ze) {
    if (te >= 0 && ze >= 0) return "RETAIN_EXPAND";
    if (te >= 0 && ze < 0) return "MOVE_TEST";
    if (te < 0 && ze >= 0) return "RECONFIGURE_REPLACE";
    return "TEST_BEFORE_REPLACE";
  }

  function fitTwoWayFixedEffects(floor) {
    const units = floor.units;
    const titleIds = Object.keys(floor.true_title_effects).sort();
    const zoneIds = Object.keys(floor.true_zone_effects).sort();
    const obsMean = units.reduce((s, u) => s + u.avg_weekly_win, 0) / units.length;
    let grandMean = obsMean;

    const byTitle = Object.fromEntries(titleIds.map((t) => [t, []]));
    const byZone = Object.fromEntries(zoneIds.map((z) => [z, []]));
    units.forEach((u, idx) => {
      byTitle[u.title_id].push(idx);
      byZone[u.zone_id].push(idx);
    });

    const alpha = Object.fromEntries(titleIds.map((t) => [t, 0]));
    const gamma = Object.fromEntries(zoneIds.map((z) => [z, 0]));

    for (let it = 0; it < 500; it++) {
      let maxDelta = 0;
      for (const t of titleIds) {
        const idxs = byTitle[t];
        let sum = 0;
        for (const i of idxs) {
          sum += units[i].avg_weekly_win - grandMean - gamma[units[i].zone_id];
        }
        const nv = sum / idxs.length;
        maxDelta = Math.max(maxDelta, Math.abs(nv - alpha[t]));
        alpha[t] = nv;
      }
      const meanA = titleIds.reduce((s, t) => s + alpha[t], 0) / titleIds.length;
      for (const t of titleIds) alpha[t] -= meanA;

      for (const z of zoneIds) {
        const idxs = byZone[z];
        let sum = 0;
        for (const i of idxs) {
          sum += units[i].avg_weekly_win - grandMean - alpha[units[i].title_id];
        }
        const nv = sum / idxs.length;
        maxDelta = Math.max(maxDelta, Math.abs(nv - gamma[z]));
        gamma[z] = nv;
      }
      const meanG = zoneIds.reduce((s, z) => s + gamma[z], 0) / zoneIds.length;
      for (const z of zoneIds) gamma[z] -= meanG;

      let predSum = 0;
      for (const u of units) {
        predSum += grandMean + alpha[u.title_id] + gamma[u.zone_id];
      }
      grandMean += obsMean - predSum / units.length;

      if (maxDelta < 1e-8) break;
    }

    let ssTot = 0;
    let ssRes = 0;
    for (const u of units) {
      ssTot += (u.avg_weekly_win - obsMean) ** 2;
      ssRes += (u.avg_weekly_win - (grandMean + alpha[u.title_id] + gamma[u.zone_id])) ** 2;
    }
    const r2 = ssTot > 1e-12 ? 1 - ssRes / ssTot : 0;

    const titleR = pearson(
      titleIds.map((t) => floor.true_title_effects[t]),
      titleIds.map((t) => alpha[t])
    );
    const zoneR = pearson(
      zoneIds.map((z) => floor.true_zone_effects[z]),
      zoneIds.map((z) => gamma[z])
    );

    const counts = {
      RETAIN_EXPAND: 0,
      MOVE_TEST: 0,
      RECONFIGURE_REPLACE: 0,
      TEST_BEFORE_REPLACE: 0,
    };

    const diagnostics = units.map((u) => {
      const te = alpha[u.title_id];
      const ze = gamma[u.zone_id];
      const quad = classifyQuadrant(te, ze);
      counts[quad] += 1;
      return {
        ...u,
        est_title_effect: Number(te.toFixed(2)),
        est_zone_effect: Number(ze.toFixed(2)),
        residual_alpha: Number((u.avg_weekly_win - (grandMean + te + ze)).toFixed(2)),
        quadrant: quad,
      };
    });

    // Rank floor average win (1 = lowest, 120 = highest)
    const sortedByWin = [...diagnostics].sort((a, b) => a.avg_weekly_win - b.avg_weekly_win);
    sortedByWin.forEach((d, idx) => {
      d.winRank = idx + 1;
    });

    return {
      grandMean,
      titleR,
      zoneR,
      rSquared: r2,
      counts,
      diagnostics,
      sortedByWin,
    };
  }

  function evaluateCapital(floor, model) {
    const HORIZON = 52;
    const capex = state.cabinetCapex;
    const disp = state.displacementPct / 100;
    const moveCost = state.moveCost;
    const reconfigCost = Math.round((moveCost * 1600) / 1200);
    const naiveCount = Math.max(1, Math.floor((floor.n_units * state.naiveCutPct) / 100));

    const unitTrueMap = Object.fromEntries(floor.units.map((u) => [u.unit_id, u]));
    const bestTitleTrue = Math.max(...Object.values(floor.true_title_effects));
    const strongZones = Object.values(floor.true_zone_effects).sort((a, b) => b - a);
    const targetRelocZoneTrue = strongZones[Math.min(3, strongZones.length - 1)];

    // 1. Naive Bottom-X% Replacement
    const bottomUnits = model.sortedByWin.slice(0, naiveCount);
    const naiveIds = new Set(bottomUnits.map((d) => d.unit_id));
    let naiveGrossWeekly = 0;
    for (const d of bottomUnits) {
      const tu = unitTrueMap[d.unit_id];
      const deltaWeekly = Math.max(0, bestTitleTrue * 0.72 - tu.true_title_effect);
      naiveGrossWeekly += deltaWeekly;
    }
    const naiveGrossAnn = naiveGrossWeekly * HORIZON;
    const naiveNetAnn = naiveGrossAnn * (1 - disp);
    const naiveDispAnn = naiveGrossAnn - naiveNetAnn;
    const naiveCapex = naiveCount * capex;
    const naiveNetGain = naiveNetAnn - naiveCapex;
    const naiveRoi = (100 * naiveNetGain) / naiveCapex;

    // 2. Dr.D Attributed Decision Method
    let attrGrossWeekly = 0;
    let attrCapex = 0;
    let replacements = 0;
    let movesReconfigs = 0;
    const actionFlags = {};

    const reconfigReplaceCands = model.diagnostics
      .filter((d) => d.quadrant === "RECONFIGURE_REPLACE")
      .sort((a, b) => a.est_title_effect - b.est_title_effect);

    reconfigReplaceCands.slice(0, 6).forEach((d, idx) => {
      const tu = unitTrueMap[d.unit_id];
      if (idx < 3) {
        const deltaWeekly = Math.max(0, bestTitleTrue * 0.80 - tu.true_title_effect);
        const netYr = deltaWeekly * HORIZON * (1 - disp);
        if (netYr > capex * 1.25) {
          attrGrossWeekly += deltaWeekly;
          attrCapex += capex;
          replacements += 1;
          actionFlags[d.unit_id] = `REPLACE $${(capex / 1000).toFixed(1)}k`;
          return;
        }
      }
      const deltaRec = Math.max(0, (0 - tu.true_title_effect) * 0.58);
      attrGrossWeekly += deltaRec;
      attrCapex += reconfigCost;
      movesReconfigs += 1;
      actionFlags[d.unit_id] = `RECONFIG $${(reconfigCost / 1000).toFixed(1)}k`;
    });

    const moveCands = model.diagnostics
      .filter((d) => d.quadrant === "MOVE_TEST")
      .sort((a, b) => a.est_zone_effect - b.est_zone_effect || b.est_title_effect - a.est_title_effect);

    moveCands.slice(0, 6).forEach((d) => {
      const tu = unitTrueMap[d.unit_id];
      const deltaMove = Math.max(0, targetRelocZoneTrue - tu.true_zone_effect);
      attrGrossWeekly += deltaMove;
      attrCapex += moveCost;
      movesReconfigs += 1;
      actionFlags[d.unit_id] = `MOVE $${(moveCost / 1000).toFixed(1)}k`;
    });

    const confoundedCands = model.diagnostics
      .filter((d) => d.quadrant === "TEST_BEFORE_REPLACE")
      .sort((a, b) => a.avg_weekly_win - b.avg_weekly_win);

    confoundedCands.slice(0, 4).forEach((d) => {
      const tu = unitTrueMap[d.unit_id];
      const deltaTest = Math.max(0, (targetRelocZoneTrue - tu.true_zone_effect) * 0.45);
      attrGrossWeekly += deltaTest;
      attrCapex += moveCost;
      movesReconfigs += 1;
      actionFlags[d.unit_id] = `TEST $${(moveCost / 1000).toFixed(1)}k`;
    });

    model.diagnostics.forEach((d) => {
      d.isNaiveCut = naiveIds.has(d.unit_id);
      d.attrAction = actionFlags[d.unit_id] || (d.quadrant === "RETAIN_EXPAND" ? "PROTECT" : "WATCHLIST");
    });

    const attrGrossAnn = attrGrossWeekly * HORIZON;
    const attrNetAnn = attrGrossAnn * (1 - disp);
    const attrDispAnn = attrGrossAnn - attrNetAnn;
    const attrNetGain = attrNetAnn - attrCapex;
    const attrRoi = attrCapex > 0 ? (100 * attrNetGain) / attrCapex : 0;

    // Confounding stats among naive cut units
    const nonReplaceInNaive = bottomUnits.filter((d) => d.est_zone_effect < 0).length;
    const strongTitleInNaive = bottomUnits.filter((d) => d.est_title_effect >= 0).length;
    const confoundRatePct = (100 * nonReplaceInNaive) / bottomUnits.length;

    const persistentBottom = bottomUnits.filter(
      (d) => d.persistence_ratio >= 0.85 && d.persistence_ratio <= 1.15
    ).length;
    const peerSpread =
      model.sortedByWin[model.sortedByWin.length - 1].avg_weekly_win - model.sortedByWin[0].avg_weekly_win;

    return {
      naive: {
        unitsTouched: naiveCount,
        capex: naiveCapex,
        gross: naiveGrossAnn,
        disp: naiveDispAnn,
        net: naiveNetAnn,
        gain: naiveNetGain,
        roi: naiveRoi,
      },
      attributed: {
        unitsTouched: replacements + movesReconfigs,
        replacements,
        movesReconfigs,
        capex: attrCapex,
        gross: attrGrossAnn,
        disp: attrDispAnn,
        net: attrNetAnn,
        gain: attrNetGain,
        roi: attrRoi,
      },
      capexSaved: naiveCapex - attrCapex,
      nonReplaceInNaive,
      strongTitleInNaive,
      confoundRatePct,
      persistentBottomPct: (100 * persistentBottom) / bottomUnits.length,
      peerSpread,
      reconfigCost,
      naiveCount,
      bottomUnits,
    };
  }

  const fmtDollar = (v) => {
    const sign = v < 0 ? "-" : "";
    return `${sign}$${Math.round(Math.abs(v)).toLocaleString("en-US")}`;
  };

  const fmtSignedDollar = (v) => {
    const sign = v >= 0 ? "+" : "-";
    return `${sign}$${Math.round(Math.abs(v)).toLocaleString("en-US")}`;
  };

  function elSvg(tag, attrs = {}, text = null) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, val] of Object.entries(attrs)) {
      node.setAttribute(k, String(val));
    }
    if (text !== null) node.textContent = text;
    return node;
  }

  function renderScatterSvg(model) {
    const wrap = document.getElementById("scatter-svg-wrap");
    const readout = document.getElementById("scatter-readout");
    wrap.innerHTML = "";

    const W = 580;
    const H = 340;
    const pad = { l: 58, r: 22, t: 24, b: 44 };
    const xMin = -355;
    const xMax = 355;
    const yMin = -380;
    const yMax = 380;
    const px = (v) => pad.l + ((v - xMin) / (xMax - xMin)) * (W - pad.l - pad.r);
    const py = (v) => pad.t + ((yMax - v) / (yMax - yMin)) * (H - pad.t - pad.b);

    const svg = elSvg("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "4-Quadrant Fixed Effects Scatter" });

    // Subtle quadrant tints
    const x0 = px(0);
    const y0 = py(0);
    svg.appendChild(elSvg("rect", { x: x0, y: pad.t, width: W - pad.r - x0, height: y0 - pad.t, fill: "rgba(56,211,159,0.05)" }));
    svg.appendChild(elSvg("rect", { x: pad.l, y: pad.t, width: x0 - pad.l, height: y0 - pad.t, fill: "rgba(34,193,195,0.05)" }));
    svg.appendChild(elSvg("rect", { x: x0, y: y0, width: W - pad.r - x0, height: H - pad.b - y0, fill: "rgba(229,180,91,0.05)" }));
    svg.appendChild(elSvg("rect", { x: pad.l, y: y0, width: x0 - pad.l, height: H - pad.b - y0, fill: "rgba(242,95,92,0.05)" }));

    // Grid & zero axes
    [-200, 200].forEach((val) => {
      svg.appendChild(elSvg("line", { x1: pad.l, y1: py(val), x2: W - pad.r, y2: py(val), stroke: "rgba(148,175,211,0.10)" }));
      svg.appendChild(elSvg("line", { x1: px(val), y1: pad.t, x2: px(val), y2: H - pad.b, stroke: "rgba(148,175,211,0.10)" }));
    });
    svg.appendChild(elSvg("line", { x1: pad.l, y1: y0, x2: W - pad.r, y2: y0, stroke: "rgba(244,247,251,0.34)", "stroke-dasharray": "4 4" }));
    svg.appendChild(elSvg("line", { x1: x0, y1: pad.t, x2: x0, y2: H - pad.b, stroke: "rgba(244,247,251,0.34)", "stroke-dasharray": "4 4" }));

    // Axis ticks & labels
    [-300, -150, 0, 150, 300].forEach((t) => {
      svg.appendChild(elSvg("text", { x: px(t), y: H - pad.b + 16, fill: "#7188a8", "font-size": 10, "font-family": "JetBrains Mono, monospace", "text-anchor": "middle" }, `${t >= 0 ? "+" : ""}$${t}`));
      svg.appendChild(elSvg("text", { x: pad.l - 8, y: py(t) + 3, fill: "#7188a8", "font-size": 10, "font-family": "JetBrains Mono, monospace", "text-anchor": "end" }, `${t >= 0 ? "+" : ""}$${t}`));
    });
    svg.appendChild(elSvg("text", { x: (pad.l + W - pad.r) / 2, y: H - 8, fill: "#9fb3cf", "font-size": 11, "text-anchor": "middle" }, "Zone Placement Effect γ ($/wk)"));
    svg.appendChild(elSvg("text", { x: 14, y: (pad.t + H - pad.b) / 2, fill: "#9fb3cf", "font-size": 11, "text-anchor": "middle", transform: `rotate(-90 14 ${(pad.t + H - pad.b) / 2})` }, "Title Quality Effect α ($/wk)"));

    // Quadrant labels
    svg.appendChild(elSvg("text", { x: pad.l + 8, y: pad.t + 14, fill: "#22c1c3", "font-size": 10, "font-weight": 700 }, "MOVE TEST (Good Title · Weak Zone)"));
    svg.appendChild(elSvg("text", { x: W - pad.r - 8, y: pad.t + 14, fill: "#38d39f", "font-size": 10, "font-weight": 700, "text-anchor": "end" }, "RETAIN & EXPAND"));
    svg.appendChild(elSvg("text", { x: pad.l + 8, y: H - pad.b - 8, fill: "#f25f5c", "font-size": 10, "font-weight": 700 }, "TEST BEFORE REPLACE (Confounded)"));
    svg.appendChild(elSvg("text", { x: W - pad.r - 8, y: H - pad.b - 8, fill: "#e5b45b", "font-size": 10, "font-weight": 700, "text-anchor": "end" }, "RECONFIG / REPLACE"));

    // Sort dots so active/naive appear clearly on top
    const ordered = [...model.diagnostics].sort((a, b) => {
      const aSel = a.unit_id === state.selectedUnitId ? 2 : a.isNaiveCut ? 1 : 0;
      const bSel = b.unit_id === state.selectedUnitId ? 2 : b.isNaiveCut ? 1 : 0;
      return aSel - bSel;
    });

    for (const d of ordered) {
      const cx = px(d.est_zone_effect);
      const cy = py(d.est_title_effect);
      const match = state.quadFilter === "ALL" || d.quadrant === state.quadFilter;
      const isSel = d.unit_id === state.selectedUnitId;
      const color = QUAD_META[d.quadrant].color;
      const opacity = isSel ? 1 : match ? 0.86 : 0.14;

      if (state.highlightNaive && d.isNaiveCut) {
        svg.appendChild(elSvg("circle", {
          cx,
          cy,
          r: isSel ? 9.5 : 7.2,
          fill: "none",
          stroke: "#f25f5c",
          "stroke-width": 1.8,
          opacity: match || isSel ? 0.95 : 0.25,
        }));
      }

      if (isSel) {
        svg.appendChild(elSvg("circle", {
          cx,
          cy,
          r: 10.5,
          fill: "none",
          stroke: "#f4f7fb",
          "stroke-width": 1.8,
        }));
      }

      const dot = elSvg("circle", {
        cx,
        cy,
        r: isSel ? 5.6 : 4.2,
        fill: color,
        opacity,
        style: "cursor:pointer",
      });
      dot.addEventListener("mouseenter", () => {
        readout.innerHTML = `<span>${d.unit_id} · ${d.title_name} @ ${d.zone_name}</span><span>α ${fmtSignedDollar(d.est_title_effect)}/wk · γ ${fmtSignedDollar(d.est_zone_effect)}/wk · Avg ${fmtDollar(d.avg_weekly_win)}/wk</span>`;
      });
      dot.addEventListener("click", () => {
        state.selectedUnitId = d.unit_id;
        renderAll(false);
      });
      svg.appendChild(dot);
    }

    wrap.appendChild(svg);
  }

  function renderEconomicsSvg(evalRes) {
    const wrap = document.getElementById("economics-svg-wrap");
    const readout = document.getElementById("economics-readout");
    wrap.innerHTML = "";

    const metrics = [
      { label: "Capex Deployed", naive: evalRes.naive.capex, attr: evalRes.attributed.capex },
      { label: "Gross Uplift / yr", naive: evalRes.naive.gross, attr: evalRes.attributed.gross },
      { label: "Displacement (-δ)", naive: -evalRes.naive.disp, attr: -evalRes.attributed.disp },
      { label: "Net Floor Lift / yr", naive: evalRes.naive.net, attr: evalRes.attributed.net },
      { label: "Yr-1 Net After Capex", naive: evalRes.naive.gain, attr: evalRes.attributed.gain },
    ];

    const W = 580;
    const H = 340;
    const pad = { l: 64, r: 22, t: 22, b: 54 };
    const vals = metrics.flatMap((m) => [m.naive, m.attr, 0]);
    const yMin = Math.min(...vals) * 1.15;
    const yMax = Math.max(...vals) * 1.12;
    const py = (v) => pad.t + ((yMax - v) / (yMax - yMin)) * (H - pad.t - pad.b);
    const y0 = py(0);

    const svg = elSvg("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "52-Week Capital Economics Comparison" });

    // Grid lines
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      const v = yMin + (i / steps) * (yMax - yMin);
      const y = py(v);
      svg.appendChild(elSvg("line", { x1: pad.l, y1: y, x2: W - pad.r, y2: y, stroke: "rgba(148,175,211,0.12)" }));
      svg.appendChild(elSvg("text", { x: pad.l - 8, y: y + 3, fill: "#7188a8", "font-size": 10, "font-family": "JetBrains Mono, monospace", "text-anchor": "end" }, `${v < 0 ? "-" : ""}$${Math.round(Math.abs(v) / 1000)}k`));
    }
    svg.appendChild(elSvg("line", { x1: pad.l, y1: y0, x2: W - pad.r, y2: y0, stroke: "rgba(244,247,251,0.42)", "stroke-width": 1.2 }));

    const slotW = (W - pad.l - pad.r) / metrics.length;
    const barW = Math.min(30, slotW * 0.28);

    metrics.forEach((m, idx) => {
      const cx = pad.l + (idx + 0.5) * slotW;
      const g = elSvg("g", { style: "cursor:pointer" });

      const drawBar = (val, xOffset, color) => {
        const yVal = py(val);
        const top = Math.min(yVal, y0);
        const h = Math.max(2, Math.abs(yVal - y0));
        g.appendChild(elSvg("rect", {
          x: cx + xOffset,
          y: top,
          width: barW,
          height: h,
          rx: 3,
          fill: color,
          opacity: 0.9,
        }));
        const labelY = val >= 0 ? top - 5 : top + h + 11;
        g.appendChild(elSvg("text", {
          x: cx + xOffset + barW / 2,
          y: labelY,
          fill: color,
          "font-size": 9.5,
          "font-family": "JetBrains Mono, monospace",
          "text-anchor": "middle",
        }, `${val < 0 ? "-" : ""}$${Math.round(Math.abs(val) / 1000)}k`));
      };

      drawBar(m.naive, -barW - 3, "#f25f5c");
      drawBar(m.attr, 3, "#38d39f");

      const parts = m.label.split(" ");
      const line1 = parts.slice(0, 2).join(" ");
      const line2 = parts.slice(2).join(" ");
      svg.appendChild(elSvg("text", { x: cx, y: H - 24, fill: "#9fb3cf", "font-size": 10, "text-anchor": "middle" }, line1));
      if (line2) {
        svg.appendChild(elSvg("text", { x: cx, y: H - 11, fill: "#7188a8", "font-size": 9.5, "text-anchor": "middle" }, line2));
      }

      g.addEventListener("mouseenter", () => {
        const diff = m.attr - m.naive;
        readout.innerHTML = `<span>${m.label}</span><span>Naive: ${fmtDollar(m.naive)} · Attributed: ${fmtDollar(m.attr)} (Δ ${fmtSignedDollar(diff)})</span>`;
      });
      svg.appendChild(g);
    });

    wrap.appendChild(svg);
  }

  let cachedModel = null;
  let cachedFloor = null;

  function renderAll(recomputeFloor = true) {
    if (recomputeFloor || !cachedFloor) {
      cachedFloor = generateFloor(state.seed);
      cachedModel = fitTwoWayFixedEffects(cachedFloor);
    }

    const model = cachedModel;
    const evalRes = evaluateCapital(cachedFloor, model);

    // Default selected unit: lowest raw-win MOVE_TEST unit (most dramatic confounding proof!)
    if (!state.selectedUnitId || !model.diagnostics.some((d) => d.unit_id === state.selectedUnitId)) {
      const moveBottom = model.sortedByWin.find((d) => d.quadrant === "MOVE_TEST");
      state.selectedUnitId = moveBottom ? moveBottom.unit_id : model.sortedByWin[0].unit_id;
    }

    // Update counts & sliders labels
    document.getElementById("seed-label").textContent = String(state.seed);
    document.getElementById("cnt-ALL").textContent = String(cachedFloor.n_units);
    Object.entries(model.counts).forEach(([q, c]) => {
      document.getElementById(`cnt-${q}`).textContent = String(c);
    });

    document.getElementById("capex-value").textContent = fmtDollar(state.cabinetCapex);
    document.getElementById("displacement-value").textContent = `${state.displacementPct}%`;
    document.getElementById("move-cost-value").textContent = fmtDollar(state.moveCost);
    document.getElementById("reconfig-cost-meta").textContent = `Reconfig trial scales 1.33× (${fmtDollar(evalRes.reconfigCost)})`;
    document.getElementById("naive-cut-value").textContent = `Bottom ${state.naiveCutPct}%`;
    document.getElementById("naive-cut-meta").textContent = `${evalRes.naiveCount} lowest raw-win units replaced`;

    // KPI Cards
    const roiEl = document.getElementById("kpi-attr-roi");
    roiEl.textContent = `${evalRes.attributed.roi >= 0 ? "+" : ""}${evalRes.attributed.roi.toFixed(1)}%`;
    roiEl.className = `kpi-value ${evalRes.attributed.roi >= 0 ? "kpi-value--emerald" : "kpi-value--coral"}`;
    document.getElementById("kpi-attr-roi-sub").textContent = `vs ${evalRes.naive.roi >= 0 ? "+" : ""}${evalRes.naive.roi.toFixed(1)}% Naive Bottom-${state.naiveCutPct}%`;

    document.getElementById("kpi-capex-saved").textContent = fmtDollar(evalRes.capexSaved);
    document.getElementById("kpi-capex-saved-sub").textContent = `${fmtDollar(evalRes.attributed.capex)} vs ${fmtDollar(evalRes.naive.capex)} Naive`;

    const gainEl = document.getElementById("kpi-net-gain");
    gainEl.textContent = fmtSignedDollar(evalRes.attributed.gain);
    gainEl.className = `kpi-value ${evalRes.attributed.gain >= 0 ? "kpi-value--teal" : "kpi-value--coral"}`;
    document.getElementById("kpi-net-gain-sub").textContent = `vs ${fmtSignedDollar(evalRes.naive.gain)} Naive (${fmtSignedDollar(evalRes.attributed.gain - evalRes.naive.gain)} advantage)`;

    document.getElementById("kpi-fe-recovery").textContent = `r = ${model.titleR.toFixed(4)}`;
    document.getElementById("kpi-fe-recovery-sub").textContent = `Title ${model.titleR.toFixed(4)} · Zone ${model.zoneR.toFixed(4)} · R² ${(model.rSquared * 100).toFixed(2)}%`;

    document.getElementById("kpi-confound").textContent = `${evalRes.confoundRatePct.toFixed(0)}%`;
    document.getElementById("kpi-confound-sub").textContent = `${evalRes.nonReplaceInNaive}/${evalRes.naiveCount} cut units hurt by weak zones (${evalRes.strongTitleInNaive} strong titles)`;

    renderScatterSvg(model);
    renderEconomicsSvg(evalRes);

    // Render Table
    const filtered = model.diagnostics.filter(
      (d) => state.quadFilter === "ALL" || d.quadrant === state.quadFilter
    );
    const priorityScore = (d) => {
      if (d.attrAction.startsWith("REPLACE")) return 0;
      if (d.attrAction.startsWith("MOVE") || d.attrAction.startsWith("RECONFIG") || d.attrAction.startsWith("TEST")) return 1;
      if (d.isNaiveCut) return 2;
      return 3;
    };
    filtered.sort((a, b) => priorityScore(a) - priorityScore(b) || a.avg_weekly_win - b.avg_weekly_win);

    document.getElementById("table-subtitle").textContent = `Showing ${filtered.length} units (${state.quadFilter === "ALL" ? "all 4 quadrants" : QUAD_META[state.quadFilter].label}) — click any row to inspect`;

    const tbody = document.getElementById("unit-tbody");
    tbody.innerHTML = "";
    for (const d of filtered) {
      const tr = document.createElement("tr");
      if (d.unit_id === state.selectedUnitId) tr.classList.add("is-selected");
      const meta = QUAD_META[d.quadrant];
      const actionDisplay = d.isNaiveCut ? `${d.attrAction} · NAIVE` : d.attrAction;
      tr.innerHTML = `
        <td class="unit-cell">${d.unit_id}</td>
        <td>${d.title_name}</td>
        <td>${d.zone_name}</td>
        <td class="num">${fmtDollar(d.avg_weekly_win)}</td>
        <td class="num">${fmtSignedDollar(d.est_title_effect)}</td>
        <td class="num">${fmtSignedDollar(d.est_zone_effect)}</td>
        <td><span class="quad-pill quad-pill--${d.quadrant}">${meta.short}</span></td>
        <td>${actionDisplay}</td>
      `;
      tr.addEventListener("click", () => {
        state.selectedUnitId = d.unit_id;
        renderAll(false);
      });
      tbody.appendChild(tr);
    }

    // Inspector & 6-Rung Proof Ladder
    const sel = model.diagnostics.find((d) => d.unit_id === state.selectedUnitId) || model.sortedByWin[0];
    const selMeta = QUAD_META[sel.quadrant];
    document.getElementById("inspector-headline").textContent = `${sel.unit_id}: ${sel.title_name} in ${sel.zone_name} (${selMeta.label})`;

    const naiveVerdict = sel.isNaiveCut
      ? `Naive Bottom-${state.naiveCutPct}% ranking flagged this unit (#${sel.winRank}/${cachedFloor.n_units} on raw win at ${fmtDollar(sel.avg_weekly_win)}/wk) for a ${fmtDollar(state.cabinetCapex)} cabinet replacement.`
      : `Raw win is ${fmtDollar(sel.avg_weekly_win)}/wk (rank #${sel.winRank}/${cachedFloor.n_units}), outside the Naive Bottom-${state.naiveCutPct}% replacement cut.`;

    let causalNote = selMeta.action;
    if (sel.quadrant === "MOVE_TEST") {
      causalNote = `Deconfounding proves ${sel.title_name} carries a positive +${fmtDollar(sel.est_title_effect)}/wk title effect, dragged down by ${fmtSignedDollar(sel.est_zone_effect)}/wk traffic in ${sel.zone_name}. Relocating costs ${fmtDollar(state.moveCost)} instead of ${fmtDollar(state.cabinetCapex)}.`;
    } else if (sel.quadrant === "TEST_BEFORE_REPLACE") {
      causalNote = `Both title (${fmtSignedDollar(sel.est_title_effect)}/wk) and zone (${fmtSignedDollar(sel.est_zone_effect)}/wk) are negative, meaning placement and game math are confounded — test cheaply (${fmtDollar(state.moveCost)}) before committing replacement capex.`;
    } else if (sel.quadrant === "RECONFIGURE_REPLACE") {
      causalNote = `${sel.zone_name} contributes +${fmtDollar(sel.est_zone_effect)}/wk while ${sel.title_name} trails by ${fmtDollar(sel.est_title_effect)}/wk — prime bank capacity justifies math reconfiguration (${fmtDollar(evalRes.reconfigCost)}) or selective replacement.`;
    }
    document.getElementById("inspector-body").textContent = `${naiveVerdict} ${causalNote}`;

    document.getElementById("inspector-facts").innerHTML = `
      <div class="fact-item"><div class="fact-label">Rung 1 · H1→H2 Persistence</div><div class="fact-val">${sel.persistence_ratio.toFixed(3)}× (${evalRes.persistentBottomPct.toFixed(0)}% stable)</div></div>
      <div class="fact-item"><div class="fact-label">Rung 2 · Peer Floor Spread</div><div class="fact-val">${fmtDollar(evalRes.peerSpread)}/wk (min→max)</div></div>
      <div class="fact-item"><div class="fact-label">Rung 3 · Fixed Effects (α / γ)</div><div class="fact-val">${fmtSignedDollar(sel.est_title_effect)} / ${fmtSignedDollar(sel.est_zone_effect)}</div></div>
      <div class="fact-item"><div class="fact-label">Rung 4 · Move / Confounded</div><div class="fact-val">${model.counts.MOVE_TEST} moves · ${model.counts.TEST_BEFORE_REPLACE} conf</div></div>
      <div class="fact-item"><div class="fact-label">Rung 5 · Displacement Net</div><div class="fact-val">${state.displacementPct}% leakage netted</div></div>
      <div class="fact-item"><div class="fact-label">Rung 6 · Dr.D Verdict</div><div class="fact-val">${sel.attrAction}</div></div>
    `;
  }

  function exportCsv() {
    if (!cachedModel) return;
    const header = "unit_id,title_name,zone_name,avg_weekly_win,first_half_avg,second_half_avg,persistence_ratio,est_title_effect,est_zone_effect,quadrant,is_naive_cut,dr_d_action\n";
    const rows = cachedModel.diagnostics.map((d) =>
      [
        d.unit_id,
        `"${d.title_name}"`,
        `"${d.zone_name}"`,
        d.avg_weekly_win,
        d.first_half_avg,
        d.second_half_avg,
        d.persistence_ratio,
        d.est_title_effect,
        d.est_zone_effect,
        d.quadrant,
        d.isNaiveCut,
        `"${d.attrAction}"`,
      ].join(",")
    );
    const blob = new Blob([header + rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `capital_attribution_seed_${state.seed}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function init() {
    document.querySelectorAll(".profile-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".profile-btn").forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        state.quadFilter = btn.dataset.quad;
        renderAll(false);
      });
    });

    const naiveBtn = document.getElementById("toggle-naive-btn");
    naiveBtn.addEventListener("click", () => {
      state.highlightNaive = !state.highlightNaive;
      naiveBtn.classList.toggle("is-active", state.highlightNaive);
      renderAll(false);
    });

    document.getElementById("reseed-btn").addEventListener("click", () => {
      state.seed = state.seed === 2203 ? 4107 : state.seed + 137;
      state.selectedUnitId = null;
      renderAll(true);
    });

    document.getElementById("export-csv-btn").addEventListener("click", exportCsv);

    const bindSlider = (id, key, recompute = false) => {
      const input = document.getElementById(id);
      input.addEventListener("input", () => {
        state[key] = Number(input.value);
        renderAll(recompute);
      });
    };
    bindSlider("capex-slider", "cabinetCapex");
    bindSlider("displacement-slider", "displacementPct");
    bindSlider("move-cost-slider", "moveCost");
    bindSlider("naive-cut-slider", "naiveCutPct");

    renderAll(true);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
