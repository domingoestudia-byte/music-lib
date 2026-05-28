import next from "eslint-config-next";

const eslintConfig = [
  ...next,
  {
    rules: {
      // Desactivado: el patrón fetch + setState dentro de useEffect
      // es el estándar en React para cargar datos iniciales.
      "react-hooks/set-state-in-effect": "off",
    },
  },
];

export default eslintConfig;
