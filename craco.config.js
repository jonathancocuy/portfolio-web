module.exports = {
  devServer: (devServerConfig) => {
    // Eliminar las opciones deprecadas para evitar warnings
    delete devServerConfig.onAfterSetupMiddleware;
    delete devServerConfig.onBeforeSetupMiddleware;
    
    // Configurar setupMiddlewares usando la nueva API
    const originalSetupMiddlewares = devServerConfig.setupMiddlewares;
    devServerConfig.setupMiddlewares = (middlewares, devServer) => {
      // Ejecutar configuración original si existe
      if (originalSetupMiddlewares) {
        return originalSetupMiddlewares(middlewares, devServer);
      }
      return middlewares;
    };
    
    return devServerConfig;
  },
  webpack: {
    configure: (webpackConfig, { env, paths }) => {
      // Ignorar warnings de source maps y Sass
      if (!webpackConfig.ignoreWarnings) {
        webpackConfig.ignoreWarnings = [];
      }
      
      webpackConfig.ignoreWarnings.push(
        /Failed to parse source map/,
        /ENOENT.*\.map/,
        /Deprecation The legacy JS API/,
        /legacy-js-api/,
      );

      // Función recursiva para modificar sass-loaders
      const modifySassLoader = (rule) => {
        if (!rule) return;
        
        if (rule.use) {
          const useArray = Array.isArray(rule.use) ? rule.use : [rule.use];
          useArray.forEach((use) => {
            if (typeof use === 'object' && use.loader) {
              if (use.loader.includes('sass-loader')) {
                use.options = {
                  ...(use.options || {}),
                  sassOptions: {
                    ...(use.options?.sassOptions || {}),
                    silenceDeprecations: ['legacy-js-api'],
                  },
                  warnRuleAsWarning: false,
                };
              }
            }
          });
        }
        
        if (rule.oneOf && Array.isArray(rule.oneOf)) {
          rule.oneOf.forEach((oneOfRule) => modifySassLoader(oneOfRule));
        }
        
        if (rule.rules && Array.isArray(rule.rules)) {
          rule.rules.forEach((r) => modifySassLoader(r));
        }
      };

      // Modificar reglas para excluir @mediapipe de source-map-loader
      const rules = webpackConfig.module.rules || [];
      
      for (const rule of rules) {
        // Buscar reglas con source-map-loader
        if (rule.enforce === 'pre' && rule.use) {
          const useArray = Array.isArray(rule.use) ? rule.use : [rule.use];
          const hasSourceMapLoader = useArray.some((use) => {
            const loader = typeof use === 'string' ? use : use.loader;
            return loader && loader.includes('source-map-loader');
          });
          
          if (hasSourceMapLoader) {
            // Agregar exclusión
            if (!rule.exclude) {
              rule.exclude = [];
            }
            
            const excludeArray = Array.isArray(rule.exclude) ? rule.exclude : [rule.exclude];
            rule.exclude = [
              ...excludeArray.filter((ex) => ex),
              /node_modules\/@mediapipe/,
              /node_modules\/@react-three\/drei\/node_modules\/@mediapipe/,
            ];
          }
        }
        
        // Modificar todos los sass-loaders recursivamente
        modifySassLoader(rule);
      }

      return webpackConfig;
    },
  },
};
