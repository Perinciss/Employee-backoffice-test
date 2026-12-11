export const environment = {
  production: false,
  appName: 'PeopleDesk',
  storageKeys: {
    authSession: 'peopledesk_session_dev',
    listState: 'peopledesk_employee_list_state_dev',
  },
  defaultPageSize: 10,
  pageSizeOptions: [10, 25, 50, 100] as const,
};
