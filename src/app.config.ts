export default defineAppConfig({
  pages: [
    'pages/Home',
    'pages/user/UserHome',
    'pages/user/UserRecords',
    'pages/admin/AdminHome',
    'pages/admin/AdminRecords'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeChat',
    navigationBarTextStyle: 'black'
  }
})