import { IMenuItem } from '@/types/nav';
import { PATH } from './path';

const NAV_ITEMS: IMenuItem[] = [
  {
    icon: '/images/icons/sidebar/ic__home.svg',
    activeIcon: '/images/icons/sidebar/ic__home.svg',
    brandImg: '/imgs/brand.png',
    label: 'ホーム',
    href: PATH.DASHBOARD,
    name: 'dashboard',
    roles: ['admin', 'customer', 'staff']
  },

  // Admin specific menu
  {
    icon: '/images/icons/ic__person.svg',
    activeIcon: '/images/icons/ic__circle.png',
    brandImg: '/imgs/brand.png',
    label: "アカウント管理",
    roles: ['admin'],
    name: 'accountManagement',
    children: [
      {
        icon: '/images/icons/ic__person_plus.svg',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "アカウント作成",
        href: PATH.CREATE_ACCOUNT,
      },
      {
        icon: '/images/icons/ic__person_list.svg',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "アカウント一覧",
        href: PATH.ACCOUNT_LIST,
      },
      {
        icon: '/images/icons/ic__plan_management.svg',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "プラン管理",
        href: PATH.PLAN_MANAGEMENT,
      }
    ]
  },

  // Customer and Staff menu
  {
    icon: '/images/icons/sidebar/ic__store_management.svg',
    activeIcon: '/images/icons/ic__circle.png',
    brandImg: '/imgs/brand.png',
    label: "店舗管理",
    name: 'storeManagement',
    roles: ['customer', 'staff'],
    children: [
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "店舗情報編集",
        href: PATH.EDITSTOREINFORMATION,
      },
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "GBP連携設定",
        href: PATH.GBPINTEGRATIONSETTINGS,
      },
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "業態設定",
        href: PATH.BUSINESSTYPESETTINGS,
      }
    ]
  },

  {
    icon: '/images/icons/sidebar/ic__survey_menagement.svg',
    activeIcon: '/images/icons/ic__circle.png',
    brandImg: '/imgs/brand.png',
    label: "アンケート管理",
    name: 'surveyManagement',
    roles: ['customer', 'staff'],
    children: [
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "アンケート作成",
        href: PATH.SURVEYCREATE,
      },
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "アンケート一覧",
        href: PATH.SURVEYLIST,
      },
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "集計結果",
        href: PATH.SURVEYRESULT,
      }
    ]
  },

  {
    icon: '/images/icons/sidebar/ic__review_management.svg',
    activeIcon: '/images/icons/ic__circle.png',
    brandImg: '/imgs/brand.png',
    label: "口コミ管理",
    name: 'reviewManagement',
    roles: ['customer', 'staff'],
    children: [
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "口コミ一覧",
        href: PATH.REVIEWS,
      },
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "返信作成",
        href: PATH.CREATEREPLY,
      },
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "分析レポート",
        href: PATH.ANALYSISREPORT,
      }
    ]
  },

  {
    icon: '/images/icons/sidebar/ic__ranking_measurement.svg',
    activeIcon: '/images/icons/ic__circle.png',
    brandImg: '/imgs/brand.png',
    label: "順位計測",
    name: 'rankingMeasurement',
    roles: ['customer', 'staff'],
    children: [
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "計測設定",
        href: PATH.RANKINGMEASURESETTINGS,
      },
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "履歴グラフ",
        href: PATH.RANKINGGRAPH,
      }
    ]
  },

  // Add after rankingMeasurement menu
  {
    icon: '/images/icons/ic__person.svg',
    activeIcon: '/images/icons/ic__person.png',
    brandImg: '/imgs/brand.png',
    label: 'サブアカウント',
    name: 'subaccountManagement',
    roles: ['customer', 'staff'],
    children: [
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "サブアカウント作成",
        href: PATH.CREATESUBACCOUNT,
      },
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "サブアカウント一覧",
        href: PATH.SUBACCOUNTLIST,
      }
    ]
  },
  {
    icon: '/images/icons/ic__linebot.svg',
    activeIcon: '/images/icons/ic__linebot.svg',
    brandImg: '/imgs/brand.png',
    label: 'LINE Bot設定',
    name: 'lineBotSettings',
    roles: ['customer', 'staff'], 
    children: [
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "MSGテンプレート",
        href: PATH.MESSAGETEMPLATE,
      },
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "アンケートUI",
        href: PATH.SURVEYUI,
      },
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "通知設定",
        href: PATH.LINENOTIFICATIONSETTING,
      },      
      {
        icon: '/images/icons/ic__circle.png',
        activeIcon: '/images/icons/ic__circle.png',
        brandImg: '/imgs/brand.png',
        label: "LINE Bot ID設定",
        href: PATH.LINEBOTID,
      }
    ]
  },

  // Admin only settings
  {
    icon: '/images/icons/sidebar/ic__system_management.svg',
    activeIcon: '/images/icons/ic__circle.png',
    brandImg: '/imgs/brand.png',
    label: "システム管理",
    name: 'systemManagement',
    roles: ['admin'],
    children: [
      {
        icon: '/images/icons/ic__gear.svg',
        activeIcon: '/images/icons/ic__gear.svg',
        brandImg: '/imgs/brand.png',
        label: "システム設定",
        href: PATH.SYSTEM_SETTING,
      },
      {
        icon: '/images/icons/ic__notification.svg',
        activeIcon: '/images/icons/ic__notification.svg',
        brandImg: '/imgs/brand.png',
        label: "通知設定",
        href: PATH.NOTIFICATION_SETTING,
      },
      {
        icon: '/images/icons/ic__api.svg',
        activeIcon: '/images/icons/ic_api.svg',
        brandImg: '/imgs/brand.png',
        label: "API設定",
        href: PATH.API_SETTING,
      }
    ]
  }
];

export const getNavItems = (role: string): IMenuItem[] => {
  return NAV_ITEMS.filter(item => {
    if (!item.roles) return true;
    return item.roles.includes(role);
  });
};