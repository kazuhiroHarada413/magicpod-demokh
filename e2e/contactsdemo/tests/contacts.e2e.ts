import { expect, test } from './fixtures';

async function addContact(screen: any, name: string) {
  await screen.getByTestId('add_button').tap();
  await screen.getByTestId('name_input').fill(name);
  await screen.getByTestId('save_button').tap();
  await expect(screen.getByText(name, { exact: true })).toBeVisible();
}

test('adds a contact and shows its details', async ({ agent, screen }) => {
  await expect(screen.getByText('連絡先がありません')).toBeVisible();

  // AI step (Claude Code): fill in the add form like a user would.
  await agent.act(
    'Tap 追加, enter name {name}, phone {phone} and email {email}, then tap 保存.',
    { params: { name: 'Taro Yamada', phone: '09012345678', email: 'taro@example.com' } },
  );

  await expect(screen.getByText('Taro Yamada', { exact: true })).toBeVisible();
  await expect(screen.getByText('連絡先がありません')).toBeHidden();

  await screen.getByText('Taro Yamada', { exact: true }).tap();
  await expect(screen.getByTestId('detail_name')).toContainText('Taro Yamada');
  await expect(screen.getByTestId('detail_phone')).toContainText('09012345678');
  await expect(screen.getByTestId('detail_email')).toContainText('taro@example.com');
});

test('deletes a contact from the detail screen', async ({ screen }) => {
  await addContact(screen, 'Hanako');

  await screen.getByText('Hanako', { exact: true }).tap();
  await screen.getByTestId('delete_button').tap();

  await expect(screen.getByText('連絡先がありません')).toBeVisible();
  await expect(screen.getByText('Hanako', { exact: true })).toBeHidden();
});

test('filters the list by name search', async ({ screen }) => {
  await addContact(screen, 'Taro');
  await addContact(screen, 'Hanako');

  await screen.getByTestId('search_input').fill('Han');

  await expect(screen.getByText('Hanako', { exact: true })).toBeVisible();
  await expect(screen.getByText('Taro', { exact: true })).toBeHidden();
});
