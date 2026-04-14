import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useAppGlobalState } from '../state/AppContext';

export const TimetableAdminScreen = ({ navigation }: any) => {
  const { addTimetableClass } = useAppGlobalState();

  const [subject, setSubject] = useState('');
  const [time, setTime] = useState('');
  const [day, setDay] = useState('');
  const [location, setLocation] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [teacherSubtitle, setTeacherSubtitle] = useState('');

  const handleSubmit = async () => {
    if (!subject || !time || !location || !teacherName) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    try {
      await addTimetableClass({
        id: 'temp',
        time,
        day,
        subject,
        location,
        locationIcon: location.toLowerCase().includes('online') ? 'videocam' : 'location-on',
        teacherName,
        teacherSubtitle,
        teacherAvatar:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuAMJ72EDvLxLgsFifhwfZTSTUn7Jv96nMoALe_8CT4A0CYbT_EC6ue4PywvoHpyR9B9bGAIbqPKxGOEx1LI0wWlc5zDUU74MhKLB_QIAH78X-V7VTiwn2iBDAXmvIH7DD0VDnyjJIFc5l0-8s39qaLk3MLnigNegrfYUwFpsQwZseUUFC3tUz-XGdvx7W_oRIOgUEYFe_H9Mbkzr75CVNRnR5CwoeQY6ksB2nR_eqeHFcXP0_QzbuSCd9JZmIJkUAaKP9OQtQzzYYA',
        tagColor: 'primary',
        type: 'school',
        createdBy: null,
      });

      Alert.alert('Success', 'School class added successfully!');
      setSubject('');
      setTime('');
      setDay('');
      setLocation('');
      setTeacherName('');
      setTeacherSubtitle('');
      navigation.goBack();
    } catch {
      // Error surfaced in AppContext
    }
  };

  return (
    <ScrollView className="flex-1 bg-background pt-24 px-6 pb-12">
      <View className="flex-row items-center justify-between mb-8">
        <TouchableOpacity onPress={() => navigation.goBack()} className="w-10 h-10 items-center justify-center rounded-full bg-surface-container">
          <MaterialIcons name="arrow-back" size={24} color="#191c1d" />
        </TouchableOpacity>
        <Text className="font-headlineExtra text-lg text-on-surface">Admin: School Timetable</Text>
        <View className="w-10 h-10" />
      </View>

      <View className="mb-6 bg-surface-container-lowest p-6 rounded-3xl shadow-sm elevation-1">
        <Text className="font-bodyBold text-lg mb-4 text-on-surface">Add School Class</Text>

        <Text className="font-bodyBold text-sm text-on-surface-variant mb-2 mt-4">Subject *</Text>
        <TextInput
          className="bg-surface-container-low p-4 rounded-xl font-body text-on-surface border border-outline-variant"
          placeholder="e.g. Science"
          placeholderTextColor="#7a7487"
          value={subject}
          onChangeText={setSubject}
        />

        <Text className="font-bodyBold text-sm text-on-surface-variant mb-2 mt-4">Time *</Text>
        <TextInput
          className="bg-surface-container-low p-4 rounded-xl font-body text-on-surface border border-outline-variant"
          placeholder="e.g. 10:00 AM"
          placeholderTextColor="#7a7487"
          value={time}
          onChangeText={setTime}
        />

        <Text className="font-bodyBold text-sm text-on-surface-variant mb-2 mt-4">Day</Text>
        <TextInput
          className="bg-surface-container-low p-4 rounded-xl font-body text-on-surface border border-outline-variant"
          placeholder="e.g. Monday"
          placeholderTextColor="#7a7487"
          value={day}
          onChangeText={setDay}
        />

        <Text className="font-bodyBold text-sm text-on-surface-variant mb-2 mt-4">Location *</Text>
        <TextInput
          className="bg-surface-container-low p-4 rounded-xl font-body text-on-surface border border-outline-variant"
          placeholder="e.g. Room 101 or Online"
          placeholderTextColor="#7a7487"
          value={location}
          onChangeText={setLocation}
        />

        <Text className="font-bodyBold text-sm text-on-surface-variant mb-2 mt-4">Teacher Name *</Text>
        <TextInput
          className="bg-surface-container-low p-4 rounded-xl font-body text-on-surface border border-outline-variant"
          placeholder="e.g. Mr. Smith"
          placeholderTextColor="#7a7487"
          value={teacherName}
          onChangeText={setTeacherName}
        />

        <Text className="font-bodyBold text-sm text-on-surface-variant mb-2 mt-4">Teacher Subtitle/Role</Text>
        <TextInput
          className="bg-surface-container-low p-4 rounded-xl font-body text-on-surface border border-outline-variant"
          placeholder="e.g. Head of Science"
          placeholderTextColor="#7a7487"
          value={teacherSubtitle}
          onChangeText={setTeacherSubtitle}
        />

      </View>

      <TouchableOpacity
        onPress={() => void handleSubmit()}
        className="bg-primary p-4 rounded-xl items-center shadow-md elevation-2 mb-10"
      >
        <Text className="font-bodyBold text-white text-lg">Publish to All Students</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};
