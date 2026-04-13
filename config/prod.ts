import type { UserConfigExport } from "@tarojs/cli";

export default {
  mini: {},
  h5: {
    /**
     * WebpackChain 插件配置
     * @docs https://taro-docs.jd.com/docs/config-detail#h5webpackchain
     */
    // webpackChain (chain) {
    //   chain.plugin('analyzer')
    //     .use(require('webpack-bundle-analyzer').BundleAnalyzerPlugin, [])
    // }
  }
} satisfies UserConfigExport<'webpack5'>;