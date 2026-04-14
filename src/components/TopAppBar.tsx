import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export const TopAppBar = () => {
  return (
    <View className="flex-row justify-between items-center px-6 py-4 bg-slate-50/80 w-full pt-12 z-50 absolute top-0 left-0 right-0">
      <View className="flex-row items-center gap-3">
        <View className="relative">
          <View className="w-10 h-10 rounded-full border-2 border-primary-container p-0.5 overflow-hidden flex items-center justify-center bg-primary-fixed">
            <Image 
              className="w-full h-full rounded-full" 
              source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5hCBKc_7Wd23WKKtXa9YoVsbJOuKwIVBMbVEG9WhefI41FnvJJSb7auAhBGohXMsoCnKA-i6NumeyD85wg4WjhkGnvE8fROclw7kGtvrLaKf2PMaN4PnhNfWp_7jVlvmWixBcf-xJKKnazZDNOjRlhd0Qlb_b1Hhc1cUeCGXdRhpMGgR9JOa-tBEQsKDiDO3o_-HXE2gwK8tsg47qSP7tNo_cZB-XoNuV6CQ-ltwNpQIinGTxlYJ_aRpNWbTQABKvDsHm8oNHnGs" }}
            />
          </View>
        </View>
        <Text className="text-xl font-headlineExtra text-[#6C3FE8] ">OnliGrow</Text>
      </View>
      <View className="flex-row items-center gap-4">
        <TouchableOpacity className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200/50">
          <MaterialIcons name="notifications-none" size={24} color="#475569" />
        </TouchableOpacity>
      </View>
    </View>
  );
};
