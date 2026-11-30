/* ============ tibia-sprite-tuning.js — AJUSTA TÚ (no se sobrescribe al importar) ============
 *
 * Modo legacy sprites (por defecto): naturalSize: true
 *   · Tamaño en pantalla = w×h del meta × G.Sprites.PX (2) × scale de la entidad (como un dex).
 *   · Minotaur 32px se ve más chico que troll 64px — igual que en el cliente Tibia.
 *   · ax/ay y s (sombra) vienen del import (`tibia-creatures-meta.js`), medidos del PNG.
 *   · Solo correcciones finas aquí: scaleMul global, footDx/footDy, byLookType
 *     (Idle/Walk y dir["0"…"3"] footDx/footDy por columna strip: 0=N/NE 1=W/NW 2=S/SW 3=E/SE).
 *
 * Modo uniforme (opcional): naturalSize: false + visualTiers + lookTypeTier
 *   · Iguala alturas “de juego” aunque el tile del cliente sea 32 o 64.
 *
 * Reimport: node tools/import_tibia_grouped.mjs --grouped <carpeta grouped>
 *
 * Criaturas: useTibiaSprites (omitir = ON con data-ui=tibia). Mapa: mapTiles.floors/walls.
 * ?sprites=off para desactivar criaturas Tibia (sólo depuración).
 * Atajos ?dev: Ctrl+[ ] scaleMul · Ctrl+; ' footDy · Ctrl+\\
 */
G.TIBIA_SPRITE_TUNING = {
  naturalSize: true,

  scaleMul: 0.8,
  footDx: 0,
  footDy: 0,
  shadowRxMul: 1,

  /* Solo si naturalSize: false */
  scaleMul32: 0.8,
  scaleMul64: 0.75,
  footDx32: 0,
  footDy32: 0,
  footDx64: 0,
  footDy64: 0,
  visualTiers: {
    pet: { targetTileH: 32 },
    medium: { targetTileH: 48 },
    big: { targetTileH: 64 }
  },
  lookTypeTier: {},

  byLookType: {
    "3": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -18,
            "footDx": 5
          },
          "1": {
            "footDx": -14,
            "footDy": -5.5
          },
          "2": {
            "footDx": 5,
            "footDy": -29
          },
          "3": {
            "footDy": -7.5,
            "footDx": 0.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -19.5,
            "footDx": 5
          },
          "1": {
            "footDx": -14.5,
            "footDy": -6.5
          },
          "2": {
            "footDx": 3.5,
            "footDy": -28
          },
          "3": {
            "footDy": -6.5,
            "footDx": -0.5
          }
        }
      }
    },
    "4": {
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -19.5,
            "footDx": 2.5
          },
          "1": {
            "footDx": -15,
            "footDy": -8.5
          },
          "2": {
            "footDx": 3,
            "footDy": -30.5
          },
          "3": {
            "footDx": -3,
            "footDy": -7
          }
        }
      },
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -18,
            "footDx": 3
          },
          "1": {
            "footDx": -14,
            "footDy": -8
          },
          "2": {
            "footDx": 3.5,
            "footDy": -30
          },
          "3": {
            "footDx": -1.5,
            "footDy": -6.5
          }
        }
      }
    },
    "5": {
      "shadowS": 1,
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -4.5,
            "footDy": -5
          },
          "1": {
            "footDx": -5.5,
            "footDy": -6.5
          },
          "3": {
            "footDx": -4.5,
            "footDy": -6.5
          }
        }
      },
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -0.5,
            "footDy": -4
          },
          "1": {
            "footDx": -0.5,
            "footDy": -6
          },
          "3": {
            "footDy": -5.5,
            "footDx": -0.5
          }
        }
      }
    },
    "6": {
      "shadowS": 1,
      "shadowRxMul": 1.14,
      "Idle": {
        "dir": {
          "0": {
            "footDy": -3.5,
            "footDx": -1
          },
          "1": {
            "footDx": -1.5,
            "footDy": -5
          },
          "2": {
            "footDx": -1,
            "footDy": -4.5
          },
          "3": {
            "footDy": -6,
            "footDx": -0.5
          }
        },
        "scaleMul": 0.95
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": -5,
            "footDy": -5.5
          },
          "1": {
            "footDx": -5.5,
            "footDy": -8
          },
          "2": {
            "footDx": -5,
            "footDy": -5.5
          },
          "3": {
            "footDy": -8.5,
            "footDx": -4.5
          }
        },
        "scaleMul": 0.95
      }
    },
    "7": {
      "Idle": {
        "scaleMul": 0.5,
        "dir": {
          "0": {
            "footDy": -5,
            "footDx": 14.5
          },
          "1": {
            "footDx": 13,
            "footDy": -7
          },
          "3": {
            "footDy": -8,
            "footDx": 13.5
          }
        }
      },
      "shadowS": 1,
      "shadowRxMul": 1.14,
      "Walk": {
        "dir": {
          "0": {
            "footDy": -5.5,
            "footDx": -0.5
          },
          "1": {
            "footDx": -2,
            "footDy": -7
          },
          "3": {
            "footDx": -2.5,
            "footDy": -7.5
          }
        }
      }
    },
    "8": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -2,
            "footDy": -2.5
          },
          "1": {
            "footDx": -0.5,
            "footDy": -5
          },
          "2": {
            "footDx": -1,
            "footDy": -4
          },
          "3": {
            "footDx": 0.5,
            "footDy": -7
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -1,
            "footDy": -2.5
          },
          "1": {
            "footDx": 0.5,
            "footDy": -3.5
          },
          "2": {
            "footDx": 0.5,
            "footDy": -2.5
          },
          "3": {
            "footDy": -5,
            "footDx": 0.5
          }
        }
      }
    },
    "14": {
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": 2.5,
            "footDy": -7.5
          },
          "1": {
            "footDx": -1.5,
            "footDy": -3.5
          },
          "2": {
            "footDx": 3.5,
            "footDy": -12.5
          },
          "3": {
            "footDx": 4,
            "footDy": -4.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": 5,
            "footDy": -8
          },
          "1": {
            "footDx": -0.5,
            "footDy": -3.5
          },
          "2": {
            "footDx": 5,
            "footDy": -12
          },
          "3": {
            "footDx": 3.5,
            "footDy": -3
          }
        }
      },
      "shadowS": 1
    },
    "15": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": 1.5,
            "footDy": -2.5
          },
          "1": {
            "footDx": 1.5,
            "footDy": -5
          },
          "3": {
            "footDx": 3.5,
            "footDy": -6
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -4.5,
            "footDy": -6
          },
          "1": {
            "footDx": -6,
            "footDy": -8.5
          },
          "3": {
            "footDx": -6,
            "footDy": -10
          }
        }
      }
    },
    "16": {
      "shadowRxMul": 1.08,
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.93,
        "footDx": -0.5,
        "footDy": -6.5,
        "dir": {
          "0": {
            "footDx": 7,
            "footDy": -16.5
          },
          "1": {
            "footDx": -5.5,
            "footDy": -3.5
          },
          "3": {
            "footDx": -0.5,
            "footDy": -5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.93,
        "footDx": -0.5,
        "footDy": -6.5,
        "dir": {
          "0": {
            "footDx": 7,
            "footDy": -16.5
          },
          "1": {
            "footDx": -5.5,
            "footDy": -3.5
          },
          "3": {
            "footDx": -0.5,
            "footDy": -5
          }
        }
      }
    },
    "17": {
      "shadowRxMul": 1.2,
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 3
          },
          "2": {
            "footDx": 3.5,
            "footDy": -4
          },
          "3": {
            "footDx": 7,
            "footDy": -4.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 3
          },
          "2": {
            "footDx": 3.5,
            "footDy": -4
          },
          "3": {
            "footDx": 7,
            "footDy": -4.5
          }
        }
      }
    },
    "18": {
      "shadowS": 1,
      "Idle": {
        "dir": {
          "0": {
            "footDy": -5,
            "footDx": 0.5
          },
          "1": {
            "footDx": 2,
            "footDy": -7
          },
          "3": {
            "footDy": -6.5,
            "footDx": 2
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDy": -6,
            "footDx": -1
          },
          "1": {
            "footDx": -2.5,
            "footDy": -4.5
          },
          "2": {
            "footDx": -1,
            "footDy": -5
          },
          "3": {
            "footDy": -4,
            "footDx": -2.5
          }
        }
      }
    },
    "19": {
      "Idle": {
        "scaleMul": 0.75,
        "dir": {
          "0": {
            "footDy": -14,
            "footDx": -1
          },
          "1": {
            "footDy": -13,
            "footDx": -1
          },
          "3": {
            "footDy": -14.5,
            "footDx": -1
          }
        }
      },
      "shadowS": 1,
      "Walk": {
        "scaleMul": 0.75,
        "dir": {
          "0": {
            "footDy": -14,
            "footDx": -1
          },
          "1": {
            "footDy": -13,
            "footDx": -1
          },
          "3": {
            "footDy": -14.5,
            "footDx": -1
          }
        }
      }
    },
    "21": {
      "shadowS": 0,
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -0.5,
            "footDy": -11.5
          },
          "1": {
            "footDx": -1.5,
            "footDy": -7
          },
          "3": {
            "footDx": -3,
            "footDy": -7
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -0.5,
            "footDy": -11.5
          },
          "1": {
            "footDx": -1.5,
            "footDy": -7
          },
          "3": {
            "footDx": -3,
            "footDy": -7
          }
        }
      }
    },
    "23": {
      "shadowS": 1,
      "shadowRxMul": 1.12,
      "Idle": {
        "dir": {
          "0": {
            "footDy": -5,
            "footDx": -0.5
          },
          "1": {
            "footDx": -1.5,
            "footDy": -7
          },
          "3": {
            "footDy": -6.5,
            "footDx": -2
          }
        },
        "scaleMul": 0.95
      },
      "Walk": {
        "dir": {
          "0": {
            "footDy": -5,
            "footDx": -1
          },
          "1": {
            "footDx": -3,
            "footDy": -7
          },
          "2": {
            "footDx": -1,
            "footDy": -5
          },
          "3": {
            "footDy": -7.5,
            "footDx": -2
          }
        },
        "scaleMul": 0.95
      }
    },
    "24": {
      "Idle": {
        "scaleMul": 0.5,
        "dir": {
          "0": {
            "footDx": -1,
            "footDy": -4.5
          },
          "1": {
            "footDy": -5.5,
            "footDx": -1
          },
          "3": {
            "footDx": -0.5,
            "footDy": -5.5
          }
        }
      },
      "shadowS": 1,
      "Walk": {
        "dir": {
          "0": {
            "footDx": -5,
            "footDy": -6
          },
          "1": {
            "footDy": -6,
            "footDx": -6
          },
          "3": {
            "footDx": -5.5,
            "footDy": -6.5
          }
        }
      }
    },
    "25": {
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -4.5,
            "footDx": -0.5
          },
          "1": {
            "footDx": -1.5,
            "footDy": -5.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -4.5
          },
          "3": {
            "footDy": -6,
            "footDx": -1
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -5.5,
            "footDx": -5
          },
          "1": {
            "footDx": -6.5,
            "footDy": -7
          },
          "3": {
            "footDx": -6,
            "footDy": -7
          }
        }
      },
      "shadowS": 1
    },
    "26": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -10.5,
            "footDx": -0.5
          },
          "1": {
            "footDx": -2.5,
            "footDy": -11
          },
          "2": {
            "footDy": -12.5,
            "footDx": 0.5
          },
          "3": {
            "footDx": 1,
            "footDy": -12
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -11,
            "footDx": -1
          },
          "1": {
            "footDx": -1,
            "footDy": -11.5
          },
          "2": {
            "footDy": -13,
            "footDx": 0.5
          },
          "3": {
            "footDy": -12,
            "footDx": -0.5
          }
        }
      }
    },
    "27": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 3.5,
            "footDy": -17.5
          },
          "1": {
            "footDx": -8.5,
            "footDy": -5
          },
          "3": {
            "footDx": -5.5,
            "footDy": -6
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 3.5,
            "footDy": -17.5
          },
          "1": {
            "footDx": -8.5,
            "footDy": -5
          },
          "3": {
            "footDx": -5.5,
            "footDy": -6
          }
        }
      }
    },
    "29": {
      "Idle": {
        "dir": {
          "0": {
            "footDx": 12,
            "footDy": -5
          },
          "1": {
            "footDx": 12,
            "footDy": -6.5
          },
          "2": {
            "footDx": 12.5,
            "footDy": -5
          },
          "3": {
            "footDy": -5.5,
            "footDx": 11
          }
        },
        "scaleMul": 0.95
      },
      "shadowS": 1,
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -5,
            "footDy": -5
          },
          "1": {
            "footDx": -6,
            "footDy": -7.5
          },
          "2": {
            "footDx": -5,
            "footDy": -5
          },
          "3": {
            "footDy": -6,
            "footDx": -5.5
          }
        }
      }
    },
    "30": {
      "shadowS": 1,
      "Idle": {
        "dir": {
          "0": {
            "footDx": 1,
            "footDy": -6.5
          },
          "1": {
            "footDx": 1,
            "footDy": -7
          },
          "3": {
            "footDx": 2,
            "footDy": -8
          }
        },
        "scaleMul": 0.95
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": -1,
            "footDy": -8.5
          },
          "1": {
            "footDx": -0.5,
            "footDy": -7.5
          },
          "3": {
            "footDx": 1,
            "footDy": -8.5
          }
        },
        "scaleMul": 0.95
      }
    },
    "31": {
      "shadowRxMul": 1.14,
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -4.5,
            "footDy": -8.5
          },
          "1": {
            "footDx": -8,
            "footDy": -2
          },
          "3": {
            "footDx": -7,
            "footDy": -2
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": 11.5,
            "footDy": -10
          },
          "1": {
            "footDx": 7,
            "footDy": -4
          },
          "3": {
            "footDx": 8.5,
            "footDy": -3.5
          }
        }
      }
    },
    "32": {
      "shadowRxMul": 1.1,
      "Idle": {
        "dir": {
          "0": {
            "footDx": 3,
            "footDy": -9.5
          },
          "1": {
            "footDx": 0.5,
            "footDy": -6
          },
          "2": {
            "footDx": 3,
            "footDy": -9.5
          },
          "3": {
            "footDx": 1.5,
            "footDy": -6
          }
        },
        "scaleMul": 1.05
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": 3,
            "footDy": -9.5
          },
          "1": {
            "footDx": 0.5,
            "footDy": -6
          },
          "2": {
            "footDx": 3,
            "footDy": -9.5
          },
          "3": {
            "footDx": 1.5,
            "footDy": -6
          }
        },
        "scaleMul": 1.05
      }
    },
    "33": {
      "shadowS": 1,
      "shadowRxMul": 1.02,
      "Idle": {
        "dir": {
          "0": {
            "footDx": -1.5,
            "footDy": -4
          },
          "1": {
            "footDx": -2.5,
            "footDy": -5.5
          },
          "2": {
            "footDx": -1,
            "footDy": -4.5
          },
          "3": {
            "footDy": -6,
            "footDx": -3
          }
        },
        "scaleMul": 0.95
      },
      "Walk": {
        "dir": {
          "0": {
            "footDy": -6.5,
            "footDx": 2.5
          },
          "1": {
            "footDx": 0.5,
            "footDy": -6.5
          },
          "2": {
            "footDx": 3.5,
            "footDy": -5.5
          },
          "3": {
            "footDy": -6,
            "footDx": -0.5
          }
        },
        "scaleMul": 0.95
      }
    },
    "35": {
      "Walk": {
        "dir": {
          "0": {
            "footDy": -13.5,
            "footDx": -5.5
          },
          "1": {
            "footDx": -6.5,
            "footDy": -19
          },
          "2": {
            "footDy": -15,
            "footDx": -9
          },
          "3": {
            "footDy": -15,
            "footDx": -3
          }
        },
        "scaleMul": 0.9
      },
      "Idle": {
        "dir": {
          "0": {
            "footDx": 4,
            "footDy": -13.5
          },
          "1": {
            "footDx": 2.5,
            "footDy": -20
          },
          "2": {
            "footDx": 0.5,
            "footDy": -12.5
          },
          "3": {
            "footDx": 5.5,
            "footDy": -17
          }
        },
        "scaleMul": 0.9
      }
    },
    "36": {
      "shadowS": 1,
      "Idle": {
        "dir": {
          "0": {
            "footDx": 6,
            "footDy": -10
          },
          "1": {
            "footDx": 3.5,
            "footDy": -7.5
          },
          "3": {
            "footDx": 5.5,
            "footDy": -9
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": -5,
            "footDy": -12
          },
          "1": {
            "footDx": -6.5,
            "footDy": -8
          },
          "3": {
            "footDx": -4.5,
            "footDy": -7.5
          }
        }
      }
    },
    "40": {
      "Idle": {
        "dir": {
          "0": {
            "footDy": -5.5,
            "footDx": 0.5
          },
          "1": {
            "footDy": -8.5,
            "footDx": 2
          },
          "2": {
            "footDy": -5,
            "footDx": -0.5
          },
          "3": {
            "footDy": -7,
            "footDx": -0.5
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDy": -6,
            "footDx": -2
          },
          "1": {
            "footDx": -3,
            "footDy": -9.5
          },
          "2": {
            "footDx": -3.5,
            "footDy": -7
          },
          "3": {
            "footDy": -6.5,
            "footDx": -4.5
          }
        }
      },
      "shadowS": 1
    },
    "41": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -24.5,
            "footDx": 8.5
          },
          "1": {
            "footDy": -4.5,
            "footDx": 2
          },
          "2": {
            "footDx": 9,
            "footDy": -18
          },
          "3": {
            "footDx": -9.5,
            "footDy": -4.5
          }
        }
      },
      "shadowS": 1,
      "Walk": {
        "dir": {
          "0": {
            "footDx": -8,
            "footDy": -29
          },
          "1": {
            "footDx": -16.5,
            "footDy": -6.5
          },
          "2": {
            "footDx": -8,
            "footDy": -20
          },
          "3": {
            "footDx": -25.5,
            "footDy": -5.5
          }
        },
        "scaleMul": 0.9
      }
    },
    "43": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -14,
            "footDx": -0.5
          },
          "1": {
            "footDx": 0.5,
            "footDy": -13
          },
          "3": {
            "footDy": -10.5,
            "footDx": 0.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -13,
            "footDx": 3.5
          },
          "1": {
            "footDx": 4.5,
            "footDy": -13
          },
          "3": {
            "footDx": 4,
            "footDy": -11.5
          }
        }
      },
      "shadowS": 1
    },
    "44": {
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": 6.5
          },
          "1": {
            "footDy": 6.5
          },
          "3": {
            "footDy": 6.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": 6.5
          },
          "1": {
            "footDy": 6.5
          },
          "3": {
            "footDy": 6.5
          }
        }
      }
    },
    "45": {
      "shadowRxMul": 0.96,
      "shadowS": 1,
      "Idle": {
        "footDy": -7,
        "dir": {
          "0": {
            "footDx": -0.5,
            "footDy": -8
          },
          "1": {
            "footDy": -11.5,
            "footDx": 0.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -9.5
          },
          "3": {
            "footDx": 3,
            "footDy": -11.5
          }
        }
      },
      "Walk": {
        "footDy": -7,
        "dir": {
          "0": {
            "footDy": -8,
            "footDx": -0.5
          },
          "1": {
            "footDy": -11.5,
            "footDx": 0.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -9.5
          },
          "3": {
            "footDx": 3,
            "footDy": -11.5
          }
        }
      }
    },
    "48": {
      "shadowS": 1,
      "Walk": {
        "dir": {
          "0": {
            "footDy": -2.5,
            "footDx": -0.5
          },
          "1": {
            "footDx": -1,
            "footDy": -5.5
          },
          "2": {
            "footDy": -2.5,
            "footDx": -2
          },
          "3": {
            "footDx": 2.5,
            "footDy": -4
          }
        },
        "scaleMul": 0.95
      },
      "Idle": {
        "dir": {
          "0": {
            "footDx": -2,
            "footDy": -4.5
          },
          "1": {
            "footDx": 1.5,
            "footDy": -4.5
          },
          "2": {
            "footDx": 0.5,
            "footDy": -2
          },
          "3": {
            "footDx": 1,
            "footDy": -6.5
          }
        },
        "scaleMul": 0.95
      }
    },
    "50": {
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -1.5,
            "footDy": -2.5
          },
          "1": {
            "footDx": -1,
            "footDy": -2.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -3.5
          },
          "3": {
            "footDy": -4,
            "footDx": -1.5
          }
        }
      },
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -2.5,
            "footDx": -1.5
          },
          "1": {
            "footDx": -2,
            "footDy": -4.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -4
          },
          "3": {
            "footDx": -0.5,
            "footDy": -5
          }
        }
      },
      "shadowS": 1
    },
    "52": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 2.5,
            "footDy": -19
          },
          "1": {
            "footDx": -9,
            "footDy": -5
          },
          "3": {
            "footDx": -5.5,
            "footDy": -5.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 2.5,
            "footDy": -19
          },
          "1": {
            "footDx": -9,
            "footDy": -5
          },
          "3": {
            "footDx": -5.5,
            "footDy": -5.5
          }
        }
      }
    },
    "56": {
      "shadowS": 0,
      "Idle": {
        "scaleMul": 0.8,
        "dir": {
          "0": {
            "footDx": 0.5,
            "footDy": -12.5
          },
          "1": {
            "footDx": 0.5,
            "footDy": -8
          },
          "2": {
            "footDx": 0.5,
            "footDy": -10
          },
          "3": {
            "footDx": -2,
            "footDy": -7.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.8,
        "dir": {
          "0": {
            "footDx": 0.5,
            "footDy": -12.5
          },
          "1": {
            "footDx": 0.5,
            "footDy": -8
          },
          "2": {
            "footDx": 0.5,
            "footDy": -10
          },
          "3": {
            "footDx": -2,
            "footDy": -7.5
          }
        }
      }
    },
    "57": {
      "shadowS": 1,
      "shadowRxMul": 1.12,
      "Idle": {
        "dir": {
          "0": {
            "footDy": -5,
            "footDx": 1
          },
          "1": {
            "footDy": -6,
            "footDx": -0.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -5
          },
          "3": {
            "footDx": -1,
            "footDy": -6
          }
        },
        "scaleMul": 0.95
      },
      "Walk": {
        "dir": {
          "0": {
            "footDy": -5.5
          },
          "1": {
            "footDx": -2,
            "footDy": -6
          },
          "2": {
            "footDy": -5.5
          },
          "3": {
            "footDx": -1,
            "footDy": -6.5
          }
        },
        "scaleMul": 0.95
      }
    },
    "60": {
      "shadowRxMul": 0.88,
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -0.5,
            "footDy": -10.5
          },
          "1": {
            "footDx": -7.5,
            "footDy": -2.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -10.5
          },
          "3": {
            "footDx": -2,
            "footDy": -2.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -0.5,
            "footDy": -10.5
          },
          "1": {
            "footDx": -7.5,
            "footDy": -2.5
          },
          "3": {
            "footDx": -2,
            "footDy": -2.5
          }
        }
      }
    },
    "61": {
      "Idle": {
        "dir": {
          "0": {
            "footDy": -5.5,
            "footDx": -1
          },
          "1": {
            "footDx": 0.5,
            "footDy": -5.5
          },
          "3": {
            "footDy": -6,
            "footDx": 1
          }
        },
        "scaleMul": 0.95
      },
      "shadowS": 1,
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -1,
            "footDy": -5
          },
          "1": {
            "footDx": -2,
            "footDy": -5.5
          },
          "3": {
            "footDy": -6,
            "footDx": -0.5
          }
        }
      }
    },
    "62": {
      "Idle": {
        "dir": {
          "0": {
            "footDx": -0.5,
            "footDy": -4
          },
          "1": {
            "footDy": -4.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -4
          },
          "3": {
            "footDy": -3.5,
            "footDx": -0.5
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": -4.5,
            "footDy": -5
          },
          "1": {
            "footDx": -5.5,
            "footDy": -5.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -4
          },
          "3": {
            "footDy": -4.5,
            "footDx": -4.5
          }
        }
      },
      "shadowS": 1
    },
    "63": {
      "Walk": {
        "dir": {
          "0": {
            "footDx": -5.5,
            "footDy": -4.5
          },
          "1": {
            "footDx": -5,
            "footDy": -5
          },
          "2": {
            "footDx": -5,
            "footDy": -4.5
          },
          "3": {
            "footDx": -4,
            "footDy": -6
          }
        },
        "scaleMul": 0.99
      },
      "shadowS": 1,
      "Idle": {
        "dir": {
          "0": {
            "footDx": -1,
            "footDy": -4
          },
          "1": {
            "footDy": -4,
            "footDx": -1.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -4
          },
          "3": {
            "footDy": -5,
            "footDx": -1
          }
        },
        "scaleMul": 0.5
      }
    },
    "64": {
      "shadowS": 1,
      "Idle": {
        "dir": {
          "0": {
            "footDx": 0.5,
            "footDy": -4
          },
          "1": {
            "footDx": 0.5,
            "footDy": -3.5
          },
          "3": {
            "footDx": -0.5,
            "footDy": -4
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": -4.5,
            "footDy": -3.5
          },
          "1": {
            "footDx": -4.5,
            "footDy": -4
          },
          "3": {
            "footDx": -5,
            "footDy": -4.5
          }
        }
      }
    },
    "65": {
      "Idle": {
        "scaleMul": 0.5,
        "dir": {
          "0": {
            "footDy": -4,
            "footDx": -1
          },
          "1": {
            "footDx": -0.5,
            "footDy": -6.5
          },
          "2": {
            "footDy": -4.5,
            "footDx": -0.5
          },
          "3": {
            "footDy": -6.5,
            "footDx": -0.5
          }
        }
      },
      "shadowS": 1,
      "shadowRxMul": 1.06,
      "Walk": {
        "dir": {
          "0": {
            "footDy": -4.5,
            "footDx": 2
          },
          "1": {
            "footDx": 2,
            "footDy": -5
          },
          "2": {
            "footDy": -5,
            "footDx": 2
          },
          "3": {
            "footDx": -0.5,
            "footDy": -5.5
          }
        },
        "scaleMul": 0.99
      }
    },
    "69": {
      "shadowS": 1,
      "Idle": {
        "dir": {
          "0": {
            "footDy": -4,
            "footDx": 0.5
          },
          "1": {
            "footDx": 0.5,
            "footDy": -4
          },
          "2": {
            "footDy": -4,
            "footDx": 0.5
          },
          "3": {
            "footDx": 2,
            "footDy": -4.5
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": -5,
            "footDy": -5
          },
          "2": {
            "footDy": -5,
            "footDx": -4.5
          },
          "3": {
            "footDx": -4,
            "footDy": -5.5
          }
        }
      }
    },
    "70": {
      "Walk": {
        "dir": {
          "0": {
            "footDx": 11,
            "footDy": -5.5
          },
          "1": {
            "footDx": 10,
            "footDy": -6.5
          },
          "2": {
            "footDx": 10.5,
            "footDy": -5.5
          },
          "3": {
            "footDx": 10.5,
            "footDy": -5.5
          }
        }
      },
      "shadowS": 1,
      "Idle": {
        "dir": {
          "0": {
            "footDx": 12.5,
            "footDy": -6
          },
          "1": {
            "footDx": 11.5,
            "footDy": -5.5
          },
          "2": {
            "footDx": 12,
            "footDy": -5.5
          },
          "3": {
            "footDx": 11.5,
            "footDy": -4.5
          }
        }
      }
    },
    "71": {
      "Walk": {
        "dir": {
          "0": {
            "footDx": 10.5,
            "footDy": -5.5
          },
          "1": {
            "footDx": 11.5,
            "footDy": -6.5
          },
          "2": {
            "footDx": 11.5,
            "footDy": -6
          },
          "3": {
            "footDx": 10,
            "footDy": -7.5
          }
        }
      },
      "shadowS": 1,
      "Idle": {
        "dir": {
          "0": {
            "footDx": 12.5,
            "footDy": -5
          },
          "1": {
            "footDx": 12.5,
            "footDy": -6.5
          },
          "2": {
            "footDx": 12,
            "footDy": -5.5
          },
          "3": {
            "footDy": -6.5,
            "footDx": 11
          }
        }
      }
    },
    "72": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -16.5,
            "footDx": -0.5
          },
          "1": {
            "footDx": -4,
            "footDy": -16
          },
          "2": {
            "footDy": -11.5,
            "footDx": -1
          },
          "3": {
            "footDy": -14,
            "footDx": -7
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDy": -17,
            "footDx": -0.5
          },
          "1": {
            "footDx": -2,
            "footDy": -14.5
          },
          "2": {
            "footDx": -1,
            "footDy": -12
          },
          "3": {
            "footDx": -8,
            "footDy": -15
          }
        },
        "scaleMul": 0.9
      }
    },
    "73": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -5,
            "footDx": -0.5
          },
          "1": {
            "footDx": 0.5,
            "footDy": -6
          },
          "2": {
            "footDy": -4.5,
            "footDx": 0.5
          },
          "3": {
            "footDy": -6,
            "footDx": 1
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -7,
            "footDx": 3.5
          },
          "1": {
            "footDx": 3.5,
            "footDy": -6
          },
          "2": {
            "footDx": 4,
            "footDy": -4.5
          },
          "3": {
            "footDy": -6,
            "footDx": 3
          }
        }
      }
    },
    "74": {
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": 1.5,
            "footDy": -9
          },
          "1": {
            "footDx": 0.5,
            "footDy": -3.5
          },
          "3": {
            "footDx": -1,
            "footDy": -3.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": 1.5,
            "footDy": -9
          },
          "1": {
            "footDx": 0.5,
            "footDy": -3.5
          },
          "3": {
            "footDx": -1,
            "footDy": -3.5
          }
        }
      }
    },
    "76": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 0.5,
            "footDy": -3
          },
          "1": {
            "footDx": -1.5,
            "footDy": -7
          },
          "2": {
            "footDx": 0.5,
            "footDy": -6.5
          },
          "3": {
            "footDy": -7,
            "footDx": -1
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -6,
            "footDy": -9
          },
          "1": {
            "footDy": -9.5,
            "footDx": -8
          },
          "2": {
            "footDx": -6.5,
            "footDy": -9.5
          },
          "3": {
            "footDy": -10.5,
            "footDx": -7
          }
        }
      }
    },
    "81": {
      "shadowS": 0,
      "Idle": {
        "scaleMul": 0.5,
        "dir": {
          "0": {
            "footDy": -14.5,
            "footDx": 6
          },
          "1": {
            "footDx": 6,
            "footDy": -10
          },
          "2": {
            "footDx": 6.5,
            "footDy": -9
          },
          "3": {
            "footDx": 5.5,
            "footDy": -8.5
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDy": -14.5,
            "footDx": 11
          },
          "1": {
            "footDx": 11.5,
            "footDy": -10.5
          },
          "2": {
            "footDx": 11,
            "footDy": -12
          },
          "3": {
            "footDx": 9,
            "footDy": -8
          }
        }
      }
    },
    "82": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -14,
            "footDx": 0.5
          },
          "2": {
            "footDy": -11,
            "footDx": 0.5
          },
          "3": {
            "footDx": 0.5,
            "footDy": -12.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 0.5,
            "footDy": -13.5
          },
          "2": {
            "footDy": -10,
            "footDx": 0.5
          },
          "3": {
            "footDy": -10.5,
            "footDx": -0.5
          }
        }
      },
      "shadowRxMul": 1.44
    },
    "93": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -4,
            "footDy": -4
          },
          "1": {
            "footDy": -6.5,
            "footDx": -2
          },
          "2": {
            "footDx": -1.5,
            "footDy": -5
          },
          "3": {
            "footDy": -7,
            "footDx": -2
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -5,
            "footDx": -5
          },
          "1": {
            "footDy": -7.5,
            "footDx": -3
          },
          "2": {
            "footDx": -2,
            "footDy": -6.5
          },
          "3": {
            "footDx": -3,
            "footDy": -7
          }
        }
      },
      "shadowS": 1
    },
    "94": {
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -15,
            "footDx": 7
          },
          "1": {
            "footDx": 5.5,
            "footDy": -9
          },
          "2": {
            "footDx": 7,
            "footDy": -15
          },
          "3": {
            "footDy": -10,
            "footDx": 5.5
          }
        }
      },
      "shadowS": 1,
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -14.5,
            "footDx": 6
          },
          "1": {
            "footDy": -9,
            "footDx": 5.5
          },
          "2": {
            "footDx": 7,
            "footDy": -15
          },
          "3": {
            "footDy": -10,
            "footDx": 5
          }
        }
      }
    },
    "105": {
      "Idle": {
        "scaleMul": 0.95,
        "footDx": 1,
        "footDy": -8.5,
        "dir": {
          "0": {
            "footDy": -12.5,
            "footDx": 0.5
          },
          "1": {
            "footDy": -9.5,
            "footDx": 1
          },
          "2": {
            "footDx": 0.5,
            "footDy": -13
          },
          "3": {
            "footDy": -9.5,
            "footDx": -0.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "footDx": 1,
        "footDy": -8.5,
        "dir": {
          "0": {
            "footDx": 3,
            "footDy": -12.5
          },
          "1": {
            "footDx": 0.5,
            "footDy": -9
          },
          "2": {
            "footDx": 2.5,
            "footDy": -14.5
          },
          "3": {
            "footDy": -9,
            "footDx": 3
          }
        }
      },
      "shadowS": 1,
      "shadowRxMul": 0.8
    },
    "106": {
      "Idle": {
        "dir": {
          "0": {
            "footDy": -12
          },
          "1": {
            "footDx": -3.5,
            "footDy": -5
          },
          "3": {
            "footDx": -5.5,
            "footDy": -4.5
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": 0.5,
            "footDy": -13.5
          },
          "1": {
            "footDx": -2,
            "footDy": -6.5
          },
          "3": {
            "footDx": -3.5,
            "footDy": -6.5
          }
        }
      }
    },
    "109": {
      "Idle": {
        "dir": {
          "0": {
            "footDx": 0.5,
            "footDy": 3
          },
          "2": {
            "footDx": 1,
            "footDy": 1
          },
          "3": {
            "footDx": 4,
            "footDy": -0.5
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": -1.5,
            "footDy": 3
          },
          "1": {
            "footDx": 2,
            "footDy": 1.5
          },
          "2": {
            "footDx": 1.5,
            "footDy": 2
          },
          "3": {
            "footDx": 4.5,
            "footDy": -3
          }
        }
      }
    },
    "111": {
      "shadowRxMul": 0.8,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -1.5,
            "footDy": -4.5
          },
          "1": {
            "footDx": -0.5,
            "footDy": -5
          },
          "3": {
            "footDx": -2.5,
            "footDy": -5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 2.5,
            "footDy": -6.5
          },
          "1": {
            "footDx": 2,
            "footDy": -5.5
          },
          "3": {
            "footDy": -4.5,
            "footDx": 0.5
          }
        }
      }
    },
    "112": {
      "shadowS": 1,
      "Idle": {
        "dir": {
          "0": {
            "footDx": -0.5,
            "footDy": -12.5
          },
          "1": {
            "footDx": -0.5,
            "footDy": -13.5
          },
          "3": {
            "footDx": 0.5,
            "footDy": -14.5
          }
        },
        "scaleMul": 0.95
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": 2,
            "footDy": -14
          },
          "1": {
            "footDx": 1,
            "footDy": -15
          },
          "3": {
            "footDx": 1.5,
            "footDy": -12
          }
        },
        "scaleMul": 0.95
      }
    },
    "117": {
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 13,
            "footDy": -5.5
          },
          "1": {
            "footDx": 15.5,
            "footDy": -8
          },
          "2": {
            "footDx": 11,
            "footDy": -6
          },
          "3": {
            "footDy": -9.5,
            "footDx": 14
          }
        }
      },
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -7,
            "footDx": 14
          },
          "1": {
            "footDx": 15.5,
            "footDy": -7
          },
          "2": {
            "footDx": 11.5,
            "footDy": -7
          },
          "3": {
            "footDy": -10.5,
            "footDx": 14.5
          }
        }
      },
      "shadowS": 1,
      "shadowRxMul": 1.2
    },
    "118": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 11.5,
            "footDy": -5.5
          },
          "1": {
            "footDx": 17.5,
            "footDy": -13.5
          },
          "2": {
            "footDx": 10,
            "footDy": -5.5
          },
          "3": {
            "footDy": -14.5,
            "footDx": 16.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -4,
            "footDx": 11
          },
          "1": {
            "footDx": 18.5,
            "footDy": -12
          },
          "2": {
            "footDx": 11.5,
            "footDy": -4.5
          },
          "3": {
            "footDy": -15,
            "footDx": 16.5
          }
        }
      },
      "shadowS": 1
    },
    "119": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 1.5,
            "footDy": -24
          },
          "1": {
            "footDx": -17,
            "footDy": -3
          },
          "3": {
            "footDx": -19,
            "footDy": -4
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 1.5,
            "footDy": -24
          },
          "1": {
            "footDx": -17,
            "footDy": -3
          },
          "3": {
            "footDx": -19,
            "footDy": -4
          }
        }
      }
    },
    "120": {
      "shadowRxMul": 1.16,
      "Idle": {
        "scaleMul": 0.71,
        "dir": {
          "0": {
            "footDy": -14,
            "footDx": 1
          },
          "1": {
            "footDx": -1,
            "footDy": -12.5
          },
          "2": {
            "footDx": 1.5,
            "footDy": -17.5
          },
          "3": {
            "footDy": -12,
            "footDx": -1
          }
        }
      },
      "Walk": {
        "scaleMul": 0.71,
        "dir": {
          "0": {
            "footDy": -14,
            "footDx": 1
          },
          "1": {
            "footDx": -1,
            "footDy": -12.5
          },
          "2": {
            "footDx": 1.5,
            "footDy": -17.5
          },
          "3": {
            "footDy": -12,
            "footDx": -1
          }
        }
      },
      "shadowS": 1
    },
    "122": {
      "shadowS": 0,
      "Idle": {
        "scaleMul": 0.95,
        "footDy": 9.5,
        "dir": {
          "0": {
            "footDx": 1.5,
            "footDy": 9.5
          },
          "1": {
            "footDx": 1.5,
            "footDy": 9.5
          },
          "2": {
            "footDx": 3,
            "footDy": 9.5
          },
          "3": {
            "footDx": 3,
            "footDy": 9.5
          },
          "4": {
            "footDx": 2.5,
            "footDy": 9.5
          },
          "5": {
            "footDx": 2.5,
            "footDy": 9.5
          },
          "6": {
            "footDx": 2.5,
            "footDy": 15
          },
          "7": {
            "footDx": 2.5,
            "footDy": 9.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "footDy": 9.5,
        "dir": {
          "0": {
            "footDx": 1.5,
            "footDy": 9.5
          },
          "1": {
            "footDx": 1.5,
            "footDy": 9.5
          },
          "2": {
            "footDx": 3,
            "footDy": 9.5
          },
          "3": {
            "footDx": 3,
            "footDy": 9.5
          },
          "4": {
            "footDx": 2.5,
            "footDy": 9.5
          },
          "5": {
            "footDx": 2.5,
            "footDy": 9.5
          },
          "6": {
            "footDx": 2.5,
            "footDy": 15
          },
          "7": {
            "footDx": 2.5,
            "footDy": 9.5
          }
        }
      }
    },
    "123": {
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -14.5,
            "footDx": 7
          },
          "1": {
            "footDy": -6.5,
            "footDx": -1.5
          },
          "2": {
            "footDx": 7,
            "footDy": -21
          },
          "3": {
            "footDx": 5.5,
            "footDy": -6.5
          }
        }
      },
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -14.5,
            "footDx": 5.5
          },
          "1": {
            "footDx": -0.5,
            "footDy": -6.5
          },
          "2": {
            "footDy": -21,
            "footDx": 4.5
          },
          "3": {
            "footDx": 5,
            "footDy": -6
          }
        }
      },
      "shadowS": 1
    },
    "124": {
      "shadowRxMul": 0.88,
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.85,
        "dir": {
          "0": {
            "footDx": -0.5,
            "footDy": -20
          },
          "1": {
            "footDx": -12.5,
            "footDy": -5.5
          },
          "3": {
            "footDx": -11.5,
            "footDy": -6.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.85,
        "dir": {
          "0": {
            "footDx": -0.5,
            "footDy": -20
          },
          "1": {
            "footDx": -12.5,
            "footDy": -5.5
          },
          "3": {
            "footDx": -11.5,
            "footDy": -6.5
          }
        }
      }
    },
    "125": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 3.5,
            "footDy": -25
          },
          "1": {
            "footDx": -12,
            "footDy": -4.5
          },
          "2": {
            "footDx": 2.5,
            "footDy": -23
          },
          "3": {
            "footDx": -14.5,
            "footDy": -5.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -24,
            "footDx": 3
          },
          "1": {
            "footDx": -12.5,
            "footDy": -4
          },
          "2": {
            "footDx": 3.5,
            "footDy": -23.5
          },
          "3": {
            "footDy": -6,
            "footDx": -16
          }
        }
      }
    },
    "128": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -4,
            "footDx": -3.5
          },
          "1": {
            "footDx": -3.5,
            "footDy": -6.5
          },
          "3": {
            "footDy": -6,
            "footDx": -3.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -3,
            "footDy": -5.5
          },
          "1": {
            "footDx": -4.5,
            "footDy": -6
          },
          "3": {
            "footDy": -6,
            "footDx": -5
          }
        }
      }
    },
    "129": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -2,
            "footDy": -3.5
          },
          "1": {
            "footDx": -0.5,
            "footDy": -4
          },
          "3": {
            "footDx": -0.5,
            "footDy": -4.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 1.5,
            "footDy": -5
          },
          "1": {
            "footDx": 1.5,
            "footDy": -4
          },
          "3": {
            "footDx": 0.5,
            "footDy": -4
          }
        }
      }
    },
    "131": {
      "shadowRxMul": 1.1,
      "shadowS": 1,
      "Idle": {
        "footDx": -2,
        "footDy": -6,
        "dir": {
          "0": {
            "footDx": -2,
            "footDy": -4.5
          },
          "1": {
            "footDx": -1.5,
            "footDy": -7
          },
          "2": {
            "footDx": -2.5,
            "footDy": -5
          },
          "3": {
            "footDx": -0.5,
            "footDy": -6
          }
        },
        "scaleMul": 0.95
      },
      "Walk": {
        "footDx": -2,
        "footDy": -6,
        "dir": {
          "0": {
            "footDx": 1.5,
            "footDy": -6.5
          },
          "1": {
            "footDx": 1.5,
            "footDy": -6.5
          },
          "2": {
            "footDx": 2.5,
            "footDy": -5.5
          },
          "3": {
            "footDx": 2,
            "footDy": -5.5
          }
        },
        "scaleMul": 0.95
      }
    },
    "133": {
      "shadowS": 1,
      "Walk": {
        "dir": {
          "0": {
            "footDy": -2,
            "footDx": -3
          },
          "1": {
            "footDx": -2,
            "footDy": -5.5
          },
          "2": {
            "footDx": -6,
            "footDy": -3
          },
          "3": {
            "footDy": -3.5,
            "footDx": -1
          }
        },
        "scaleMul": 0.95
      },
      "Idle": {
        "dir": {
          "0": {
            "footDx": -3,
            "footDy": -1
          },
          "1": {
            "footDy": -6.5,
            "footDx": -1
          },
          "2": {
            "footDx": -5.5,
            "footDy": -2.5
          },
          "3": {
            "footDy": -3.5,
            "footDx": -0.5
          }
        },
        "scaleMul": 0.95
      }
    },
    "134": {
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -3,
            "footDy": -4.5
          },
          "1": {
            "footDy": -6.5,
            "footDx": -3.5
          },
          "3": {
            "footDy": -6,
            "footDx": -3.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -5.5,
            "footDx": -3.5
          },
          "1": {
            "footDy": -5.5,
            "footDx": -4
          },
          "3": {
            "footDy": -6,
            "footDx": -4
          }
        }
      },
      "shadowS": 1
    },
    "137": {
      "shadowS": 1,
      "Idle": {
        "dir": {
          "0": {
            "footDx": -1,
            "footDy": -3
          },
          "2": {
            "footDx": -1.5,
            "footDy": -3.5
          },
          "3": {
            "footDy": -4
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": -2,
            "footDy": -4
          },
          "1": {
            "footDx": -2.5,
            "footDy": -4.5
          },
          "3": {
            "footDx": -3,
            "footDy": -4
          }
        }
      }
    },
    "139": {
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -3,
            "footDy": -5
          },
          "1": {
            "footDy": -5.5,
            "footDx": -5
          },
          "2": {
            "footDx": -3,
            "footDy": -5
          },
          "3": {
            "footDx": -6,
            "footDy": -6.5
          }
        }
      },
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -4.5,
            "footDx": -3
          },
          "1": {
            "footDy": -5,
            "footDx": -3.5
          },
          "2": {
            "footDx": -3,
            "footDy": -4.5
          },
          "3": {
            "footDx": -4,
            "footDy": -6
          }
        }
      },
      "shadowS": 1
    },
    "146": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -2.5,
            "footDy": -4.5
          },
          "2": {
            "footDx": -3.5,
            "footDy": -4.5
          },
          "3": {
            "footDx": -3,
            "footDy": -7
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -3,
            "footDy": -5
          },
          "2": {
            "footDx": -3.5,
            "footDy": -5
          },
          "3": {
            "footDy": -6,
            "footDx": -3
          }
        }
      }
    },
    "152": {
      "shadowS": 1,
      "Idle": {
        "dir": {
          "0": {
            "footDx": -3.5,
            "footDy": -4.5
          },
          "2": {
            "footDx": -3.5,
            "footDy": -4
          },
          "3": {
            "footDx": -3.5,
            "footDy": -4
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": -3.5,
            "footDy": -4.5
          },
          "2": {
            "footDx": -3.5,
            "footDy": -4
          },
          "3": {
            "footDx": -3.5,
            "footDy": -4
          }
        }
      }
    },
    "153": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -1,
            "footDy": -5
          },
          "1": {
            "footDy": -4
          },
          "3": {
            "footDx": 2,
            "footDy": -3
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 1,
            "footDy": -5
          },
          "1": {
            "footDx": 1,
            "footDy": -4.5
          },
          "3": {
            "footDx": 2,
            "footDy": -4
          }
        }
      }
    },
    "159": {
      "Idle": {
        "dir": {
          "0": {
            "footDx": -1.5,
            "footDy": -4.5
          },
          "1": {
            "footDx": -3,
            "footDy": -5
          },
          "2": {
            "footDx": -1,
            "footDy": -4.5
          },
          "3": {
            "footDy": -5.5,
            "footDx": -2.5
          }
        },
        "scaleMul": 0.99
      },
      "shadowS": 1,
      "Walk": {
        "dir": {
          "0": {
            "footDy": -5,
            "footDx": -2
          },
          "1": {
            "footDx": -2.5,
            "footDy": -5.5
          },
          "2": {
            "footDx": -1.5,
            "footDy": -5
          },
          "3": {
            "footDx": -2.5,
            "footDy": -6
          }
        },
        "scaleMul": 0.99
      }
    },
    "192": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.85,
        "dir": {
          "0": {
            "footDx": 4,
            "footDy": -14.5
          },
          "1": {
            "footDx": -1,
            "footDy": -11.5
          },
          "2": {
            "footDx": 6,
            "footDy": -18.5
          },
          "3": {
            "footDx": 4,
            "footDy": -12
          }
        }
      },
      "Walk": {
        "scaleMul": 0.85,
        "dir": {
          "0": {
            "footDx": 4,
            "footDy": -14.5
          },
          "1": {
            "footDx": -1,
            "footDy": -11.5
          },
          "2": {
            "footDx": 6,
            "footDy": -18.5
          },
          "3": {
            "footDx": 4,
            "footDy": -12
          }
        }
      }
    },
    "195": {
      "Idle": {
        "dir": {
          "0": {
            "footDy": -5.5,
            "footDx": -0.5
          },
          "1": {
            "footDx": -0.5,
            "footDy": -8
          },
          "2": {
            "footDy": -5,
            "footDx": -0.5
          },
          "3": {
            "footDy": -7,
            "footDx": -0.5
          }
        },
        "scaleMul": 0.9
      },
      "shadowS": 1,
      "shadowRxMul": 0.98,
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -1,
            "footDy": -6
          },
          "1": {
            "footDx": -1.5,
            "footDy": -7.5
          },
          "2": {
            "footDy": -6,
            "footDx": -1
          },
          "3": {
            "footDy": -9,
            "footDx": -3.5
          }
        }
      }
    },
    "197": {
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -14,
            "footDx": 5
          },
          "1": {
            "footDx": 3,
            "footDy": -14.5
          },
          "2": {
            "footDy": -15,
            "footDx": 3.5
          },
          "3": {
            "footDx": 5,
            "footDy": -11.5
          }
        }
      },
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -14,
            "footDx": 4.5
          },
          "1": {
            "footDx": 3,
            "footDy": -14.5
          },
          "2": {
            "footDx": 4,
            "footDy": -15.5
          },
          "3": {
            "footDy": -12.5,
            "footDx": 4.5
          }
        }
      },
      "shadowS": 2
    },
    "201": {
      "Idle": {
        "dir": {
          "0": {
            "footDy": -14,
            "footDx": 3
          },
          "1": {
            "footDx": -2,
            "footDy": -21
          },
          "2": {
            "footDx": 0.5,
            "footDy": -16
          },
          "3": {
            "footDy": -17.5,
            "footDx": -1.5
          }
        },
        "scaleMul": 0.9
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -7.5,
            "footDy": -13
          },
          "1": {
            "footDx": -12,
            "footDy": -20
          },
          "2": {
            "footDx": -8.5,
            "footDy": -17.5
          },
          "3": {
            "footDx": -11.5,
            "footDy": -18
          }
        }
      }
    },
    "212": {
      "Walk": {
        "dir": {
          "0": {
            "footDy": -6,
            "footDx": -2.5
          },
          "1": {
            "footDx": -5.5,
            "footDy": -5
          },
          "2": {
            "footDx": -2.5,
            "footDy": -5.5
          },
          "3": {
            "footDx": -5,
            "footDy": -2
          }
        }
      },
      "Idle": {
        "dir": {
          "0": {
            "footDy": -2.5,
            "footDx": -1
          },
          "1": {
            "footDx": -1.5,
            "footDy": -2.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -3.5
          },
          "3": {
            "footDx": -2
          }
        }
      }
    },
    "214": {
      "shadowS": 1,
      "Walk": {
        "dir": {
          "0": {
            "footDx": -8.5,
            "footDy": -4.5
          },
          "1": {
            "footDx": -1,
            "footDy": -8
          },
          "2": {
            "footDx": -4,
            "footDy": -5
          },
          "3": {
            "footDy": -12.5,
            "footDx": -1
          }
        }
      },
      "Idle": {
        "dir": {
          "0": {
            "footDx": -4.5,
            "footDy": -3
          },
          "1": {
            "footDx": 2,
            "footDy": -6.5
          },
          "2": {
            "footDx": -1,
            "footDy": -4
          },
          "3": {
            "footDy": -11,
            "footDx": 2
          }
        }
      }
    },
    "215": {
      "shadowS": 1,
      "Walk": {
        "dir": {
          "0": {
            "footDx": -3,
            "footDy": -3.5
          },
          "1": {
            "footDy": -8.5,
            "footDx": 2.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -5.5
          },
          "3": {
            "footDy": -11.5,
            "footDx": 1
          }
        }
      },
      "Idle": {
        "dir": {
          "0": {
            "footDx": -3.5,
            "footDy": -2
          },
          "1": {
            "footDx": 2,
            "footDy": -7.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -4
          },
          "3": {
            "footDy": -10.5,
            "footDx": 0.5
          }
        }
      }
    },
    "216": {
      "shadowS": 1,
      "Walk": {
        "dir": {
          "0": {
            "footDx": -8,
            "footDy": -5.5
          },
          "1": {
            "footDy": -9.5,
            "footDx": -1
          },
          "2": {
            "footDx": -4,
            "footDy": -6
          },
          "3": {
            "footDy": -12.5,
            "footDx": -1
          }
        }
      },
      "Idle": {
        "dir": {
          "0": {
            "footDy": -4.5,
            "footDx": -4.5
          },
          "1": {
            "footDy": -6,
            "footDx": 2
          },
          "2": {
            "footDx": -0.5,
            "footDy": -4.5
          },
          "3": {
            "footDx": 2,
            "footDy": -10.5
          }
        }
      }
    },
    "217": {
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": 6.5
          },
          "1": {
            "footDy": 6.5
          },
          "2": {
            "footDy": 6.5
          },
          "3": {
            "footDy": 6.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": 6.5
          },
          "1": {
            "footDy": 6.5
          },
          "3": {
            "footDy": 6.5
          }
        }
      }
    },
    "219": {
      "Idle": {
        "dir": {
          "0": {
            "footDy": -16.5,
            "footDx": 9.5
          },
          "1": {
            "footDx": 8.5,
            "footDy": -14.5
          },
          "2": {
            "footDx": 9,
            "footDy": -16
          },
          "3": {
            "footDy": -15.5,
            "footDx": 11
          }
        },
        "scaleMul": 0.9
      },
      "Walk": {
        "dir": {
          "0": {
            "footDy": -19,
            "footDx": 9.5
          },
          "1": {
            "footDy": -16,
            "footDx": 8.5
          },
          "2": {
            "footDx": 11,
            "footDy": -17.5
          },
          "3": {
            "footDy": -17.5,
            "footDx": 9
          }
        },
        "scaleMul": 0.9
      }
    },
    "223": {
      "Idle": {
        "dir": {
          "0": {
            "footDy": 6.5
          },
          "1": {
            "footDy": 6.5
          },
          "3": {
            "footDy": 6.5
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDy": 6.5
          },
          "1": {
            "footDy": 6.5
          },
          "3": {
            "footDy": 6.5
          }
        }
      }
    },
    "225": {
      "shadowS": 1,
      "Idle": {
        "dir": {
          "0": {
            "footDx": 0.5,
            "footDy": -4
          },
          "1": {
            "footDx": 0.5,
            "footDy": -4.5
          },
          "3": {
            "footDx": 1,
            "footDy": -3
          }
        },
        "scaleMul": 0.95
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": 0.5,
            "footDy": -4
          },
          "1": {
            "footDx": 0.5,
            "footDy": -4.5
          },
          "3": {
            "footDx": 1,
            "footDy": -3
          }
        },
        "scaleMul": 0.95
      }
    },
    "249": {
      "shadowRxMul": 1.2,
      "shadowS": 0,
      "Idle": {
        "scaleMul": 0.85,
        "dir": {
          "0": {
            "footDx": -3,
            "footDy": -3
          },
          "1": {
            "footDx": 1.5,
            "footDy": -9.5
          },
          "2": {
            "footDx": 0.5,
            "footDy": -2
          },
          "3": {
            "footDy": -12.5,
            "footDx": 2
          }
        }
      },
      "Walk": {
        "scaleMul": 0.85,
        "dir": {
          "0": {
            "footDx": 3,
            "footDy": -4
          },
          "1": {
            "footDx": 5.5,
            "footDy": -9
          },
          "2": {
            "footDx": 6,
            "footDy": -4.5
          },
          "3": {
            "footDy": -13,
            "footDx": 7
          }
        }
      }
    },
    "250": {
      "shadowRxMul": 1.16,
      "Idle": {
        "dir": {
          "0": {
            "footDx": -1.5,
            "footDy": -5.5
          },
          "1": {
            "footDx": -2,
            "footDy": -3.5
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": -1.5,
            "footDy": -5.5
          },
          "1": {
            "footDx": -2,
            "footDy": -3.5
          }
        }
      }
    },
    "253": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 13.5,
            "footDy": -4.5
          },
          "2": {
            "footDx": 15.5,
            "footDy": -7
          },
          "3": {
            "footDx": 20,
            "footDy": -10
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -2.5
          },
          "2": {
            "footDx": 1.5,
            "footDy": -3.5
          },
          "3": {
            "footDx": 3.5,
            "footDy": -7.5
          }
        }
      }
    },
    "254": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.85,
        "dir": {
          "0": {
            "footDx": 1,
            "footDy": -4.5
          },
          "1": {
            "footDx": 1.5,
            "footDy": -5.5
          },
          "2": {
            "footDx": 1.5,
            "footDy": -5.5
          },
          "3": {
            "footDx": 1,
            "footDy": -4
          }
        }
      },
      "Walk": {
        "scaleMul": 0.85,
        "dir": {
          "0": {
            "footDx": 1,
            "footDy": -4.5
          },
          "1": {
            "footDx": 1.5,
            "footDy": -5.5
          },
          "2": {
            "footDx": 1.5,
            "footDy": -5.5
          },
          "3": {
            "footDx": 1,
            "footDy": -4
          }
        }
      }
    },
    "258": {
      "shadowS": 1,
      "Walk": {
        "dir": {
          "0": {
            "footDx": 4,
            "footDy": -17
          },
          "1": {
            "footDx": -8,
            "footDy": -5
          },
          "3": {
            "footDx": -4.5,
            "footDy": -4.5
          }
        },
        "scaleMul": 0.95
      },
      "Idle": {
        "dir": {
          "0": {
            "footDy": -16,
            "footDx": 4
          },
          "1": {
            "footDx": -5,
            "footDy": -5
          },
          "3": {
            "footDx": -3.5,
            "footDy": -4.5
          }
        },
        "scaleMul": 0.95
      }
    },
    "259": {
      "shadowRxMul": 1.2,
      "shadowS": 0,
      "Idle": {
        "scaleMul": 0.85,
        "dir": {
          "0": {
            "footDx": -1.5,
            "footDy": -2.5
          },
          "1": {
            "footDx": 3,
            "footDy": -9
          },
          "2": {
            "footDx": 0.5,
            "footDy": -2.5
          },
          "3": {
            "footDy": -11.5,
            "footDx": 3
          }
        }
      },
      "Walk": {
        "scaleMul": 0.85,
        "dir": {
          "0": {
            "footDx": 3.5,
            "footDy": -4
          },
          "1": {
            "footDx": 6.5,
            "footDy": -8.5
          },
          "2": {
            "footDx": 6,
            "footDy": -4
          },
          "3": {
            "footDy": -12,
            "footDx": 6
          }
        }
      }
    },
    "260": {
      "shadowRxMul": 1.2,
      "shadowS": 0,
      "Idle": {
        "scaleMul": 0.85,
        "dir": {
          "0": {
            "footDx": -2,
            "footDy": -3
          },
          "1": {
            "footDx": 2.5,
            "footDy": -9
          },
          "2": {
            "footDx": 0.5,
            "footDy": -1.5
          },
          "3": {
            "footDx": 2.5,
            "footDy": -11
          }
        }
      },
      "Walk": {
        "scaleMul": 0.85,
        "dir": {
          "0": {
            "footDx": 3,
            "footDy": -3
          },
          "1": {
            "footDx": 6.5,
            "footDy": -8.5
          },
          "2": {
            "footDx": 6.5,
            "footDy": -4
          },
          "3": {
            "footDx": 6.5,
            "footDy": -12.5
          }
        }
      }
    },
    "264": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "1": {
            "footDx": 2.5,
            "footDy": -4
          },
          "3": {
            "footDx": 1.5,
            "footDy": -3.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "1": {
            "footDx": 2.5,
            "footDy": -4
          },
          "3": {
            "footDx": 1.5,
            "footDy": -3.5
          }
        }
      }
    },
    "274": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.5,
        "dir": {
          "0": {
            "footDy": -11
          },
          "2": {
            "footDy": -9
          },
          "3": {
            "footDx": -3,
            "footDy": -7
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": 11,
            "footDy": -4.5
          },
          "1": {
            "footDx": 7,
            "footDy": 2
          },
          "2": {
            "footDx": 10.5,
            "footDy": -3.5
          },
          "3": {
            "footDx": 1.5,
            "footDy": 2
          }
        }
      }
    },
    "276": {
      "Idle": {
        "dir": {
          "0": {
            "footDx": 0.5,
            "footDy": -8.5
          },
          "2": {
            "footDx": -1,
            "footDy": -8
          },
          "3": {
            "footDx": -0.5,
            "footDy": -6
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": 0.5,
            "footDy": -8.5
          },
          "2": {
            "footDx": -1,
            "footDy": -8
          },
          "3": {
            "footDx": -0.5,
            "footDy": -6
          }
        }
      }
    },
    "281": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -6,
            "footDx": 1
          },
          "1": {
            "footDx": -1,
            "footDy": -6.5
          },
          "2": {
            "footDx": 1.5,
            "footDy": -5
          },
          "3": {
            "footDy": -7.5,
            "footDx": -3.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -6.5,
            "footDx": -5
          },
          "1": {
            "footDx": -8.5,
            "footDy": -10
          },
          "2": {
            "footDx": -5,
            "footDy": -7
          },
          "3": {
            "footDy": -10,
            "footDx": -8.5
          }
        }
      }
    },
    "282": {
      "Idle": {
        "dir": {
          "0": {
            "footDx": 31,
            "footDy": -5.5
          },
          "1": {
            "footDx": 30,
            "footDy": -9
          },
          "2": {
            "footDx": 24,
            "footDy": -5.5
          },
          "3": {
            "footDx": 30.5,
            "footDy": -8.5
          }
        },
        "scaleMul": 0.9
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": -6,
            "footDy": -6.5
          },
          "1": {
            "footDx": -7,
            "footDy": -10
          },
          "3": {
            "footDx": -4,
            "footDy": -9.5
          }
        },
        "scaleMul": 0.9
      },
      "shadowS": 1
    },
    "294": {
      "Idle": {
        "dir": {
          "0": {
            "footDx": -2,
            "footDy": -20.5
          },
          "1": {
            "footDy": 8,
            "footDx": -1.5
          },
          "2": {
            "footDx": -1.5,
            "footDy": 7.5
          },
          "3": {
            "footDx": -30,
            "footDy": 7.5
          }
        },
        "scaleMul": 0.9
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -21.5,
            "footDx": -2.5
          },
          "1": {
            "footDy": 7,
            "footDx": -3
          },
          "2": {
            "footDx": -3,
            "footDy": 7.5
          },
          "3": {
            "footDx": -31.5,
            "footDy": 7.5
          }
        }
      },
      "shadowS": 0
    },
    "296": {
      "shadowS": 1,
      "Idle": {
        "dir": {
          "0": {
            "footDx": -1,
            "footDy": -5.5
          },
          "1": {
            "footDx": -2.5,
            "footDy": -5.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -4.5
          },
          "3": {
            "footDy": -7,
            "footDx": 0.5
          }
        },
        "scaleMul": 0.95
      },
      "Walk": {
        "dir": {
          "0": {
            "footDy": -5.5,
            "footDx": -6.5
          },
          "1": {
            "footDy": -6,
            "footDx": -3
          },
          "2": {
            "footDx": -2.5,
            "footDy": -5.5
          },
          "3": {
            "footDy": -9,
            "footDx": -3.5
          }
        },
        "scaleMul": 0.95
      }
    },
    "297": {
      "shadowS": 1,
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -5,
            "footDx": -1.5
          },
          "1": {
            "footDx": -2,
            "footDy": -5.5
          },
          "3": {
            "footDy": -6,
            "footDx": -4
          }
        }
      },
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -4,
            "footDx": -1
          },
          "1": {
            "footDy": -5,
            "footDx": -1
          },
          "2": {
            "footDx": -0.5,
            "footDy": -4.5
          },
          "3": {
            "footDx": 0.5,
            "footDy": -6
          }
        }
      }
    },
    "298": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -5,
            "footDx": -1.5
          },
          "1": {
            "footDy": -5,
            "footDx": 0.5
          },
          "2": {
            "footDx": -1,
            "footDy": -5
          },
          "3": {
            "footDy": -5,
            "footDx": 1
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -6,
            "footDx": 3
          },
          "1": {
            "footDy": -6,
            "footDx": 2
          },
          "3": {
            "footDy": -6.5,
            "footDx": 1.5
          }
        }
      },
      "shadowS": 1
    },
    "313": {
      "shadowS": 1,
      "shadowRxMul": 0.88,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -1,
            "footDy": -5
          },
          "1": {
            "footDx": -1.5,
            "footDy": -3
          },
          "2": {
            "footDx": 0.5,
            "footDy": -5
          },
          "3": {
            "footDy": -4.5,
            "footDx": -2.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -4,
            "footDx": -1.5
          },
          "1": {
            "footDx": -1.5,
            "footDy": -4
          },
          "2": {
            "footDx": -0.5,
            "footDy": -4
          },
          "3": {
            "footDy": -5,
            "footDx": -3
          }
        }
      }
    },
    "314": {
      "shadowS": 0,
      "Idle": {
        "scaleMul": 0.75,
        "footDx": 0,
        "footDy": -11
      },
      "Walk": {
        "scaleMul": 0.75,
        "footDx": 0,
        "footDy": -11
      }
    },
    "316": {
      "Idle": {
        "scaleMul": 0.75,
        "dir": {
          "0": {
            "footDy": -10
          },
          "1": {
            "footDx": -0.5,
            "footDy": -8.5
          },
          "3": {
            "footDy": -10,
            "footDx": -1
          }
        }
      },
      "Walk": {
        "scaleMul": 0.75,
        "dir": {
          "0": {
            "footDy": -12,
            "footDx": 1
          },
          "1": {
            "footDx": -1,
            "footDy": -10.5
          },
          "3": {
            "footDy": -11,
            "footDx": -1.5
          }
        }
      },
      "shadowS": 1
    },
    "323": {
      "shadowS": 1,
      "shadowRxMul": 1.14,
      "Idle": {
        "dir": {
          "0": {
            "footDy": -4.5,
            "footDx": -0.5
          },
          "1": {
            "footDx": -2,
            "footDy": -6.5
          },
          "2": {
            "footDx": -1,
            "footDy": -5
          },
          "3": {
            "footDy": -6.5,
            "footDx": -2
          }
        },
        "scaleMul": 0.95
      },
      "Walk": {
        "dir": {
          "0": {
            "footDy": -4.5,
            "footDx": -0.5
          },
          "1": {
            "footDx": -3,
            "footDy": -6.5
          },
          "2": {
            "footDx": -1,
            "footDy": -6.5
          },
          "3": {
            "footDx": -3,
            "footDy": -7
          }
        },
        "scaleMul": 0.95
      }
    },
    "341": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -19,
            "footDx": 2
          },
          "1": {
            "footDx": -7.5,
            "footDy": -8.5
          },
          "2": {
            "footDy": -23.5,
            "footDx": 2
          },
          "3": {
            "footDy": -8.5,
            "footDx": -2
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -20.5,
            "footDx": 3
          },
          "1": {
            "footDx": -7.5,
            "footDy": -7
          },
          "2": {
            "footDy": -23,
            "footDx": 1
          },
          "3": {
            "footDx": -4,
            "footDy": -7
          }
        }
      }
    },
    "342": {
      "Idle": {
        "dir": {
          "0": {
            "footDy": -20.5,
            "footDx": -1
          },
          "1": {
            "footDx": -8.5,
            "footDy": -7.5
          },
          "2": {
            "footDx": 1.5,
            "footDy": -25
          },
          "3": {
            "footDx": -5,
            "footDy": -7
          }
        },
        "scaleMul": 0.9
      },
      "Walk": {
        "dir": {
          "0": {
            "footDy": -20.5,
            "footDx": -0.5
          },
          "1": {
            "footDx": -8.5,
            "footDy": -5.5
          },
          "2": {
            "footDx": 2,
            "footDy": -23
          },
          "3": {
            "footDx": -6,
            "footDy": -7.5
          }
        },
        "scaleMul": 0.9
      }
    },
    "349": {
      "shadowS": 0,
      "Idle": {
        "scaleMul": 0.95
      },
      "Walk": {
        "scaleMul": 0.95
      },
      "shadowRxMul": 1.28
    },
    "350": {
      "shadowS": 1,
      "Idle": {
        "dir": {
          "0": {
            "footDx": 2.5,
            "footDy": -7
          },
          "1": {
            "footDx": 3,
            "footDy": -5.5
          },
          "3": {
            "footDx": 2,
            "footDy": -6
          }
        },
        "scaleMul": 0.9
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": -9.5,
            "footDy": -7
          },
          "1": {
            "footDx": -10.5,
            "footDy": -5.5
          },
          "3": {
            "footDx": -9.5,
            "footDy": -6
          }
        },
        "scaleMul": 0.9
      }
    },
    "380": {
      "shadowRxMul": 1.12,
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 4.5,
            "footDy": -18
          },
          "1": {
            "footDx": -5,
            "footDy": -5
          },
          "3": {
            "footDx": -5,
            "footDy": -5.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 4.5,
            "footDy": -18
          },
          "1": {
            "footDx": -5,
            "footDy": -5
          },
          "3": {
            "footDx": -5,
            "footDy": -5.5
          }
        }
      }
    },
    "393": {
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": 18,
            "footDy": -15.5
          },
          "1": {
            "footDx": 8,
            "footDy": -7
          },
          "2": {
            "footDx": 17.5,
            "footDy": -16
          },
          "3": {
            "footDx": 14.5,
            "footDy": -4
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -16.5
          },
          "1": {
            "footDx": -10.5,
            "footDy": -7.5
          },
          "3": {
            "footDx": -8,
            "footDy": -4.5
          }
        }
      }
    },
    "400": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -18,
            "footDx": 22.5
          },
          "1": {
            "footDy": -8.5,
            "footDx": 21.5
          },
          "2": {
            "footDx": 22,
            "footDy": -19
          },
          "3": {
            "footDx": 23.5,
            "footDy": -8.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -21.5,
            "footDx": 24
          },
          "1": {
            "footDx": 18.5,
            "footDy": -8.5
          },
          "3": {
            "footDx": 18,
            "footDy": -8.5
          }
        }
      }
    },
    "403": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 10.5,
            "footDy": -8.5
          },
          "1": {
            "footDy": -5,
            "footDx": 16.5
          },
          "2": {
            "footDx": 15.5,
            "footDy": -5.5
          },
          "3": {
            "footDy": -10.5,
            "footDx": 13
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 10.5,
            "footDy": -6
          },
          "1": {
            "footDx": 14.5,
            "footDy": -7.5
          },
          "2": {
            "footDx": 16,
            "footDy": -4.5
          },
          "3": {
            "footDx": 10.5,
            "footDy": -13.5
          }
        }
      }
    },
    "404": {
      "Idle": {
        "dir": {
          "0": {
            "footDy": -18,
            "footDx": 24.5
          },
          "1": {
            "footDx": 17,
            "footDy": -6.5
          },
          "2": {
            "footDx": 22.5,
            "footDy": -17.5
          },
          "3": {
            "footDy": -6.5,
            "footDx": 17
          }
        },
        "scaleMul": 0.9
      },
      "Walk": {
        "dir": {
          "0": {
            "footDy": -18,
            "footDx": 24.5
          },
          "1": {
            "footDx": 17,
            "footDy": -6.5
          },
          "2": {
            "footDx": 22.5,
            "footDy": -17.5
          },
          "3": {
            "footDy": -6.5,
            "footDx": 17
          }
        },
        "scaleMul": 0.9
      }
    },
    "413": {
      "Walk": {
        "dir": {
          "0": {
            "footDy": -7,
            "footDx": 16
          },
          "1": {
            "footDx": 18.5,
            "footDy": -12
          },
          "2": {
            "footDx": 16.5,
            "footDy": -7
          },
          "3": {
            "footDy": -10.5,
            "footDx": 18.5
          }
        },
        "scaleMul": 0.9
      },
      "Idle": {
        "dir": {
          "0": {
            "footDx": 15,
            "footDy": -7.5
          },
          "1": {
            "footDy": -12.5,
            "footDx": 17.5
          },
          "2": {
            "footDx": 17,
            "footDy": -8
          },
          "3": {
            "footDy": -10,
            "footDx": 18.5
          }
        },
        "scaleMul": 0.9
      }
    },
    "425": {
      "shadowS": 1,
      "Walk": {
        "dir": {
          "0": {
            "footDy": -5.5,
            "footDx": -0.5
          },
          "2": {
            "footDy": -6,
            "footDx": -0.5
          },
          "3": {
            "footDy": -7,
            "footDx": 0.5
          }
        },
        "scaleMul": 0.95
      },
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -4,
            "footDx": 0.5
          },
          "1": {
            "footDy": -6,
            "footDx": 0.5
          },
          "2": {
            "footDx": -0.5,
            "footDy": -4.5
          },
          "3": {
            "footDy": -6,
            "footDx": 1
          }
        }
      }
    },
    "470": {
      "Walk": {
        "dir": {
          "0": {
            "footDx": 2,
            "footDy": -5.5
          },
          "1": {
            "footDx": -0.5,
            "footDy": -8.5
          },
          "2": {
            "footDx": 0.5,
            "footDy": -5.5
          },
          "3": {
            "footDy": -7,
            "footDx": -2
          }
        }
      },
      "Idle": {
        "dir": {
          "0": {
            "footDx": 1,
            "footDy": -6.5
          },
          "1": {
            "footDx": 0.5,
            "footDy": -9.5
          },
          "2": {
            "footDx": 0.5,
            "footDy": -5.5
          },
          "3": {
            "footDy": -8,
            "footDx": -0.5
          }
        }
      }
    },
    "528": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": 6.5,
            "footDx": 1.5
          },
          "1": {
            "footDx": 4,
            "footDy": 6.5
          },
          "2": {
            "footDx": 2,
            "footDy": 6.5
          },
          "3": {
            "footDx": 3.5,
            "footDy": 6.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": 6.5,
            "footDx": 1.5
          },
          "1": {
            "footDx": 4,
            "footDy": 6.5
          },
          "2": {
            "footDx": 2,
            "footDy": 6.5
          },
          "3": {
            "footDx": 3.5,
            "footDy": 6.5
          }
        }
      },
      "shadowS": 0
    },
    "529": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 4.5,
            "footDy": -21
          },
          "1": {
            "footDy": -6.5,
            "footDx": -7
          },
          "2": {
            "footDx": 5.5,
            "footDy": -21
          },
          "3": {
            "footDx": -6,
            "footDy": -8.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 4.5,
            "footDy": -22
          },
          "1": {
            "footDy": -7,
            "footDx": -5
          },
          "2": {
            "footDx": 6,
            "footDy": -22.5
          },
          "3": {
            "footDx": -3.5,
            "footDy": -8.5
          }
        }
      },
      "shadowS": 1
    },
    "530": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -6,
            "footDy": -3
          },
          "1": {
            "footDx": -9.5,
            "footDy": -1
          },
          "2": {
            "footDy": -6,
            "footDx": -3.5
          },
          "3": {
            "footDx": -5,
            "footDy": -3
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -2.5,
            "footDx": -6
          },
          "1": {
            "footDx": -10.5,
            "footDy": -2
          },
          "2": {
            "footDx": -2.5,
            "footDy": -5.5
          },
          "3": {
            "footDy": -2.5,
            "footDx": -5.5
          }
        }
      },
      "shadowS": 1,
      "shadowRxMul": 1.28
    },
    "531": {
      "shadowS": 0,
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": 6.5
          },
          "2": {
            "footDy": 6.5
          },
          "3": {
            "footDy": 6.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": 6.5
          },
          "2": {
            "footDy": 6.5
          },
          "3": {
            "footDy": 6.5
          }
        }
      }
    },
    "532": {
      "shadowS": 1,
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -2.5,
            "footDy": -6
          },
          "2": {
            "footDx": -3.5,
            "footDy": -4.5
          },
          "3": {
            "footDx": -3,
            "footDy": -6
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -2.5,
            "footDy": -6
          },
          "1": {
            "footDx": -3.5,
            "footDy": -4.5
          },
          "2": {
            "footDx": -3.5,
            "footDy": -4.5
          },
          "3": {
            "footDx": -3,
            "footDy": -6
          }
        }
      }
    },
    "535": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -9,
            "footDx": 3.5
          },
          "1": {
            "footDx": -0.5,
            "footDy": -11.5
          },
          "2": {
            "footDx": 1.5,
            "footDy": -9
          },
          "3": {
            "footDx": -2.5,
            "footDy": -9.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -10.5,
            "footDx": -9.5
          },
          "1": {
            "footDy": -14,
            "footDx": -12.5
          },
          "2": {
            "footDx": -10,
            "footDy": -11
          },
          "3": {
            "footDx": -12,
            "footDy": -13
          }
        }
      }
    },
    "566": {
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDy": -6,
            "footDx": -3
          },
          "1": {
            "footDy": -8.5,
            "footDx": -1
          },
          "2": {
            "footDx": -1,
            "footDy": -5
          },
          "3": {
            "footDy": -9.5,
            "footDx": -1
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": -0.5,
            "footDy": -4
          },
          "1": {
            "footDx": -2.5,
            "footDy": -9.5
          },
          "2": {
            "footDx": -2,
            "footDy": -6
          },
          "3": {
            "footDy": -8,
            "footDx": 1.5
          }
        }
      },
      "shadowS": 1
    },
    "567": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -1,
            "footDy": -4.5
          },
          "1": {
            "footDx": -1.5,
            "footDy": -9
          },
          "2": {
            "footDx": 0.5,
            "footDy": -7.5
          },
          "3": {
            "footDy": -11,
            "footDx": -0.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 6.5,
            "footDy": -8.5
          },
          "1": {
            "footDy": -14,
            "footDx": 4
          },
          "2": {
            "footDx": 8.5,
            "footDy": -11.5
          },
          "3": {
            "footDx": 7.5,
            "footDy": -15
          }
        }
      }
    },
    "712": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -19,
            "footDx": -1.5
          },
          "1": {
            "footDx": -2.5,
            "footDy": 9
          },
          "2": {
            "footDx": -2,
            "footDy": 9
          },
          "3": {
            "footDx": -30,
            "footDy": 9
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -3,
            "footDy": -21.5
          },
          "1": {
            "footDy": 9,
            "footDx": -3
          },
          "2": {
            "footDx": -2.5,
            "footDy": 9
          },
          "3": {
            "footDx": -35,
            "footDy": 9
          }
        }
      },
      "shadowS": 0
    },
    "716": {
      "shadowS": 1,
      "shadowRxMul": 1.26,
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -15.5,
            "footDx": 4.5
          },
          "1": {
            "footDx": -16,
            "footDy": -5.5
          },
          "2": {
            "footDx": 5.5,
            "footDy": -31.5
          },
          "3": {
            "footDy": -3,
            "footDx": -0.5
          }
        }
      },
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -17.5,
            "footDx": 4.5
          },
          "1": {
            "footDx": -14,
            "footDy": -5
          },
          "2": {
            "footDx": 4.5,
            "footDy": -24
          },
          "3": {
            "footDy": -4,
            "footDx": 0.5
          }
        }
      }
    },
    "1029": {
      "shadowRxMul": 1.22,
      "shadowS": 0,
      "Idle": {
        "scaleMul": 0.5,
        "dir": {
          "0": {
            "footDx": 10.5,
            "footDy": -15
          },
          "1": {
            "footDx": 14.5,
            "footDy": -8.5
          },
          "2": {
            "footDx": 11,
            "footDy": -8.5
          },
          "3": {
            "footDx": 8.5,
            "footDy": -9.5
          }
        }
      },
      "Walk": {
        "dir": {
          "0": {
            "footDx": -5.5,
            "footDy": -16
          },
          "1": {
            "footDx": -0.5,
            "footDy": -9.5
          },
          "2": {
            "footDx": -5.5,
            "footDy": -9.5
          },
          "3": {
            "footDx": -9,
            "footDy": -10
          }
        }
      }
    },
    "1048": {
      "Idle": {
        "dir": {
          "0": {
            "footDx": 3,
            "footDy": -13.5
          },
          "1": {
            "footDx": -1,
            "footDy": -6
          },
          "2": {
            "footDx": 3.5,
            "footDy": -19
          },
          "3": {
            "footDx": 3.5,
            "footDy": -7.5
          }
        },
        "scaleMul": 0.9
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": 4,
            "footDy": -14
          },
          "1": {
            "footDx": -1,
            "footDy": -6.5
          },
          "2": {
            "footDy": -17.5,
            "footDx": 3
          },
          "3": {
            "footDy": -6.5,
            "footDx": 3
          }
        }
      }
    },
    "1649": {
      "shadowRxMul": 0.9,
      "Idle": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": 5,
            "footDy": -25
          },
          "1": {
            "footDx": -11,
            "footDy": -4
          },
          "3": {
            "footDx": -14,
            "footDy": -4
          }
        }
      },
      "Walk": {
        "scaleMul": 0.95,
        "dir": {
          "0": {
            "footDx": 5,
            "footDy": -25
          },
          "1": {
            "footDx": -11,
            "footDy": -4
          },
          "3": {
            "footDx": -14,
            "footDy": -4
          }
        }
      }
    },
    "1927": {
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -14,
            "footDx": -4
          },
          "1": {
            "footDy": -9,
            "footDx": -7
          },
          "2": {
            "footDx": -4,
            "footDy": -9.5
          },
          "3": {
            "footDx": -9.5,
            "footDy": -13.5
          }
        }
      },
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -3,
            "footDy": -13.5
          },
          "1": {
            "footDy": -8.5,
            "footDx": -8.5
          },
          "2": {
            "footDx": -3.5,
            "footDy": -10.5
          },
          "3": {
            "footDy": -11.5,
            "footDx": -8.5
          }
        }
      }
    },
    "1928": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -12.5,
            "footDx": -8.5
          },
          "1": {
            "footDx": -8,
            "footDy": -9
          },
          "2": {
            "footDx": -7,
            "footDy": -8.5
          },
          "3": {
            "footDx": -11,
            "footDy": -10.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -14,
            "footDx": -2.5
          },
          "1": {
            "footDx": -2,
            "footDy": -8.5
          },
          "2": {
            "footDx": -1,
            "footDy": -8
          },
          "3": {
            "footDx": -5.5,
            "footDy": -10
          }
        }
      }
    },
    "1929": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDx": -11.5,
            "footDy": -14
          },
          "1": {
            "footDx": -6.5,
            "footDy": -15.5
          },
          "2": {
            "footDx": -5.5,
            "footDy": -10
          },
          "3": {
            "footDx": -4,
            "footDy": -20.5
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -14.5,
            "footDx": -7
          },
          "1": {
            "footDx": 0.5,
            "footDy": -16
          },
          "2": {
            "footDx": -1,
            "footDy": -9
          },
          "3": {
            "footDy": -21.5,
            "footDx": -1
          }
        }
      }
    },
    "1930": {
      "Idle": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -13.5,
            "footDx": -3
          },
          "1": {
            "footDx": -6,
            "footDy": -10.5
          },
          "2": {
            "footDy": -11,
            "footDx": -6
          },
          "3": {
            "footDy": -12.5,
            "footDx": -6
          }
        }
      },
      "Walk": {
        "scaleMul": 0.9,
        "dir": {
          "0": {
            "footDy": -11.5,
            "footDx": -7.5
          },
          "1": {
            "footDx": -6,
            "footDy": -8.5
          },
          "2": {
            "footDy": -10,
            "footDx": -5
          },
          "3": {
            "footDy": -12.5,
            "footDx": -7
          }
        }
      }
    }
  },

  /** Mapa: sustituir PNG de suelo; paredes siguen procedurales hasta mapTiles.walls. */
  mapTiles: {
    floors: false,
    walls: false
  }
};
