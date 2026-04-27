import {
  Building,
  LayoutDashboard,
  Lock,
  Settings,
  User,
  Book,
  Package,
  Printer,
  Forklift,
  Cuboid,
} from "lucide-react";

export const sidebarData = [
  {
    title: "General",
    permission: ["super_admin"],
    items: [
      {
        title: "Dashboard",
        url: "/dashboard",
        icon: LayoutDashboard,
        permission: ["super_admin"],
      },
      {
        title: "Users",
        url: "/users",
        icon: User,
        permission: ["super_admin"],
      },
      {
        title: "Books",
        url: "/books",
        icon: Book,
        permission: ["super_admin"],
      },
      {
        title: "Printers",
        url: "/printers",
        icon: Printer,
        permission: ["super_admin"],
      },
         {
        title: "Printing Orders",
        url: "/printing-orders",
        icon: Cuboid,
        permission: ["super_admin"],
      },
         {
        title: "Lifting Orders",
        url: "/lifting-orders",
        icon: Forklift,
        permission: ["super_admin"],
      },
      {
        title: "Master",
        icon: Settings,
        permission: ["super_admin"],
        items: [
          {
            title: "Department",
            url: "/master/department",
            permission: ["super_admin"],
          },
          {
            title: "Session",
            url: "/master/session",
            permission: ["super_admin"],
          },
          {
            title: "Materials",
            url: "/materials",
            permission: ["super_admin"],
          },
          {
            title: "Book Title",
            url: "/master/book-title",
            permission: ["super_admin"],
          },
          {
            title: "Book Size",
            url: "/master/book-size",
            permission: ["super_admin"],
          },
          {
            title: "Book Format",
            url: "/master/book-format",
            permission: ["super_admin"],
          },
          {
            title: "Book Binding",
            url: "/master/book-binding",
            permission: ["super_admin"],
          },
          {
            title: "Book Color",
            url: "/master/book-color",
            permission: ["super_admin"],
          },
          {
            title: "Subject",
            url: "/master/subject",
            permission: ["super_admin"],
          },
          {
            title: "Class",
            url: "/master/class",
            permission: ["super_admin"],
          },
             {
            title: "Rate Cards",
            url: "/master/rate-cards",
            permission: ["super_admin"],
          },
        ],
      },
    ],
  },
  // {
  //   title: "Pages",
  //   permission: ["admin"],
  //   items: [
  //     {
  //       title: "Auth",
  //       icon: Lock,
  //       permission: ["admin"],
  //       items: [
  //         {
  //           title: "Sign In 1",
  //           url: "/login1",
  //           permission: ["admin"],
  //         },
  //         {
  //           title: "Sign In 2",
  //           url: "/login2",
  //           permission: ["admin"],
  //         },
  //         {
  //           title: "Sign In 3",
  //           url: "/login3",
  //           permission: ["admin"],
  //         },
  //       ],
  //     },
  //   ],
  // },
];
