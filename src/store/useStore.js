import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { ApiService } from '../services/api';

// Auth Store
export const useAuthStore = create()(
  devtools(
    persist(
      (set, get) => ({
        user: null,
        isAuthenticated: false,
        loading: false,

        login: async (email, password) => {
          set({ loading: true });
          try {
            // For now, we'll use a simple authentication
            // In production, this would integrate with Supabase Auth
            const mockUsers = {
              'admin@campus.edu': {
                password: 'admin123',
                user: {
                  id: '1',
                  email: 'admin@campus.edu',
                  fullName: 'Admin User',
                  role: 'admin',
                },
              },
              'student@campus.edu': {
                password: 'student123',
                user: {
                  id: '2',
                  email: 'student@campus.edu',
                  fullName: 'John Student',
                  role: 'student',
                },
              },
              'faculty@campus.edu': {
                password: 'faculty123',
                user: {
                  id: '3',
                  email: 'faculty@campus.edu',
                  fullName: 'Dr. Jane Faculty',
                  role: 'faculty',
                },
              },
              'worker@campus.edu': {
                password: 'worker123',
                user: {
                  id: '4',
                  email: 'worker@campus.edu',
                  fullName: 'Mike Worker',
                  role: 'worker',
                },
              },
              'staffmgr@campus.edu': {
                password: 'staff123',
                user: {
                  id: '5',
                  email: 'staffmgr@campus.edu',
                  fullName: 'Staff Manager',
                  role: 'staff_manager',
                },
              },
              'workermgr@campus.edu': {
                password: 'workermgr123',
                user: {
                  id: '6',
                  email: 'workermgr@campus.edu',
                  fullName: 'Worker Manager',
                  role: 'worker_manager',
                },
              },
              'eventmgr@campus.edu': {
                password: 'event123',
                user: {
                  id: '7',
                  email: 'eventmgr@campus.edu',
                  fullName: 'Event Manager',
                  role: 'event_manager',
                },
              },
            };

            const mockUser = mockUsers[email];
            if (mockUser && mockUser.password === password) {
              set({
                user: mockUser.user,
                isAuthenticated: true,
                loading: false,
              });
            } else {
              throw new Error('Invalid email or password');
            }
          } catch (error) {
            set({ loading: false });
            throw error;
          }
        },

        logout: () => {
          set({
            user: null,
            isAuthenticated: false,
          });
        },

        updateUser: (updates) => {
          const currentUser = get().user;
          if (currentUser) {
            set({
              user: { ...currentUser, ...updates },
            });
          }
        },
      }),
      {
        name: 'auth-storage',
        partialize: (state) => ({
          user: state.user,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    )
  )
);

// Notification Store
export const useNotificationStore = create()(
  devtools((set, get) => ({
    notifications: [],
    unreadCount: 0,
    loading: false,

    fetchNotifications: async (userId) => {
      set({ loading: true });
      try {
        const notifications = await ApiService.getUserNotifications(userId);
        const unreadCount = notifications.filter(n => !n.read).length;
        set({
          notifications,
          unreadCount,
          loading: false,
        });
      } catch (error) {
        set({ loading: false });
        console.error('Failed to fetch notifications:', error);
      }
    },

    markAsRead: async (notificationId) => {
      try {
        await ApiService.markNotificationAsRead(notificationId);
        const { notifications } = get();
        const updatedNotifications = notifications.map(n =>
          n.id === notificationId ? { ...n, read: true } : n
        );
        const unreadCount = updatedNotifications.filter(n => !n.read).length;
        set({
          notifications: updatedNotifications,
          unreadCount,
        });
      } catch (error) {
        console.error('Failed to mark notification as read:', error);
      }
    },

    markAllAsRead: async (userId) => {
      try {
        await ApiService.markAllNotificationsAsRead(userId);
        const { notifications } = get();
        const updatedNotifications = notifications.map(n => ({ ...n, read: true }));
        set({
          notifications: updatedNotifications,
          unreadCount: 0,
        });
      } catch (error) {
        console.error('Failed to mark all notifications as read:', error);
      }
    },

    addNotification: (notification) => {
      const { notifications } = get();
      const updatedNotifications = [notification, ...notifications];
      const unreadCount = updatedNotifications.filter(n => !n.read).length;
      set({
        notifications: updatedNotifications,
        unreadCount,
      });
    },
  }))
);

// App Store
export const useAppStore = create()(
  devtools(
    persist(
      (set) => ({
        sidebarOpen: true,
        setSidebarOpen: (open) => set({ sidebarOpen: open }),
        theme: 'light',
        setTheme: (theme) => set({ theme }),
      }),
      {
        name: 'app-storage',
      }
    )
  )
);
