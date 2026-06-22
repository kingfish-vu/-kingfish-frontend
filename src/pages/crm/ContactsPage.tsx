import { Badge, Button, ListPageRecipe, type DataTableColumn } from '@design-system/index';

interface ContactRow {
  company: string;
  email: string;
  id: string;
  name: string;
  status: 'Active' | 'Pending' | 'Archived';
}

const contacts: ContactRow[] = [
  { id: '1', name: 'Jane Cooper', company: 'Acme Inc', email: 'jane@acme.test', status: 'Active' },
  { id: '2', name: 'Wade Warren', company: 'Globex', email: 'wade@globex.test', status: 'Pending' },
  { id: '3', name: 'Esther Howard', company: 'Initech', email: 'esther@initech.test', status: 'Archived' },
];

const columns: Array<DataTableColumn<ContactRow>> = [
  { key: 'name', header: 'Name' },
  { key: 'company', header: 'Company' },
  { key: 'email', header: 'Email' },
  {
    key: 'status',
    header: 'Status',
    render: (row) => (
      <Badge tone={row.status === 'Active' ? 'success' : row.status === 'Pending' ? 'warning' : 'secondary'}>
        {row.status}
      </Badge>
    ),
  },
];

const ContactsPage = () => {
  return (
    <ListPageRecipe
      actions={<Button variant="primary">Add Contact</Button>}
      breadcrumbs={[
        { label: 'CRM', path: '/crm/contacts' },
        { label: 'Contacts' },
      ]}
      columns={columns}
      data={contacts}
      rowKey={(row) => row.id}
      title="Contacts"
    />
  );
};

export default ContactsPage;
