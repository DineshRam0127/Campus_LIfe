import Header from './Header';
import Sidebar from './Sidebar';

export default function DashboardLayout({
  children,
  menuItems,
  notifications,
}) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar menuItems={menuItems} />
      <div className="flex-1 flex flex-col">
        <Header notifications={notifications} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
