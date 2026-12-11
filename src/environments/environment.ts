export const environment = {
  production: true,
  appName: 'PeopleDesk',
  storageKeys: {
    authSession: 'peopledesk_session',
    listState: 'peopledesk_employee_list_state',
  },
  defaultPageSize: 10,
  pageSizeOptions: [10, 25, 50, 100] as const,
};
