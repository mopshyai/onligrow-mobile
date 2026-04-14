import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useAppGlobalState } from '../state/AppContext';
import { TimetableSession } from '../data/mockData';

const TAG_COLORS = [
  { value: 'primary', label: 'Blue', bg: 'bg-primary' },
  { value: 'tertiary', label: 'Green', bg: 'bg-tertiary' },
];

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const StudentTimetableScreen = ({ navigation }: any) => {
  const {
    personalTimetable,
    loadingPersonalTimetable,
    addTimetableClass,
    deleteTimetableClass,
    updateTimetableClass,
    userId
  } = useAppGlobalState();

  const [subject, setSubject] = useState('');
  const [time, setTime] = useState('');
  const [day, setDay] = useState('');
  const [location, setLocation] = useState('');
  const [teacherName, setTeacherName] = useState('');
  const [teacherSubtitle, setTeacherSubtitle] = useState('');
  const [selectedColor, setSelectedColor] = useState<'primary' | 'tertiary'>('primary');
  const [editingId, setEditingId] = useState<string | null>(null);

  const resetForm = () => {
    setSubject('');
    setTime('');
    setDay('');
    setLocation('');
    setTeacherName('');
    setTeacherSubtitle('');
    setSelectedColor('primary');
    setEditingId(null);
  };

  const handleEdit = (session: TimetableSession) => {
    setSubject(session.subject);
    setTime(session.time);
    setDay(session.day || '');
    setLocation(session.location);
    setTeacherName(session.teacherName);
    setTeacherSubtitle(session.teacherSubtitle);
    setSelectedColor(session.tagColor);
    setEditingId(session.id);
  };

  const handleDelete = (sessionId: string) => {
    Alert.alert(
      'Delete Class',
      'Are you sure you want to delete this class?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTimetableClass(sessionId);
              Alert.alert('Success', 'Class deleted successfully!');
            } catch {
              // Error surfaced in AppContext
            }
          },
        },
      ]
    );
  };

  const handleSubmit = async () => {
    if (!subject || !time || !location || !teacherName) {
      Alert.alert('Error', 'Please fill all required fields (Subject, Time, Location, Teacher Name)');
      return;
    }

    try {
      if (editingId) {
        await updateTimetableClass(editingId, {
          subject,
          time,
          day: day || undefined,
          location,
          locationIcon: location.toLowerCase().includes('online') ? 'videocam' : 'location-on',
          teacherName,
          teacherSubtitle,
          tagColor: selectedColor,
        });
        Alert.alert('Success', 'Class updated successfully!');
      } else {
        await addTimetableClass({
          id: 'temp',
          time,
          day: day || undefined,
          subject,
          location,
          locationIcon: location.toLowerCase().includes('online') ? 'videocam' : 'location-on',
          teacherName,
          teacherSubtitle,
          teacherAvatar:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAMJ72EDvLxLgsFifhwfZTSTUn7Jv96nMoALe_8CT4A0CYbT_EC6ue4PywvoHpyR9B9bGAIbqPKxGOEx1LI0wWlc5zDUU74MhKLB_QIAH78X-V7VTiwn2iBDAXmvIH7DD0VDnyjJIFc5l0-8s39qaLk3MLnigNegrfYUwFpsQwZseUUFC3tUz-XGdvx7W_oRIOgUEYFe_H9Mbkzr75CVNRnR5CwoeQY6ksB2nR_eqeHFcXP0_QzbuSCd9JZmIJkUAaKP9OQtQzzYYA',
          tagColor: selectedColor,
          type: 'personal',
          createdBy: userId,
        });
        Alert.alert('Success', 'Class added to your timetable!');
      }
      resetForm();
    } catch {
      // Error surfaced in AppContext
    }
  };

  return (
    <ScrollView className="flex-1 bg-background pt-24 px-6 pb-12">
      <View className="flex-row items-center justify-between mb-8">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="w-10 h-10 items-center justify-center rounded-full bg-surface-container"
        >
          <MaterialIcons name="arrow-back" size={24} color="#191c1d" />
        </TouchableOpacity>
        <Text className="font-headlineExtra text-lg text-on-surface">My Timetable</Text>
        <View className="w-10 h-10" />
      </View>

      {/* My Classes List */}
      {loadingPersonalTimetable ? (
        <View className="items-center justify-center py-12">
          <ActivityIndicator size="large" color="#6750a4" />
          <Text className="text-on-surface-variant font-body mt-4">Loading your timetable...</Text>
        </View>
      ) : personalTimetable.length > 0 ? (
        <View className="mb-6">
          <Text className="font-bodyBold text-sm text-on-surface-variant mb-3">
            Your Classes ({personalTimetable.length})
          </Text>
          {personalTimetable.map((session) => (
            <View
              key={session.id}
              className="bg-surface-container-lowest p-4 rounded-2xl mb-3"
            >
              <View className="flex-row items-start justify-between mb-2">
                <View className="flex-1">
                  <Text className="font-bodyBold text-on-surface text-base">{session.subject}</Text>
                  <Text className="text-xs text-on-surface-variant font-body mt-1">
                    {session.time}
                    {session.day ? ` • ${session.day}` : ''}
                  </Text>
                  <Text className="text-xs text-on-surface-variant font-body">
                    {session.location} • {session.teacherName}
                  </Text>
                </View>
                <View className="flex-row gap-2">
                  <TouchableOpacity
                    onPress={() => handleEdit(session)}
                    className="w-8 h-8 items-center justify-center rounded-full bg-surface-container"
                  >
                    <MaterialIcons name="edit" size={16} color="#6750a4" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDelete(session.id)}
                    className="w-8 h-8 items-center justify-center rounded-full bg-surface-container"
                  >
                    <MaterialIcons name="delete" size={16} color="#ba1a1a" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      ) : null}

      {/* Add/Edit Class Form */}
      <View className="mb-6 bg-surface-container-lowest p-6 rounded-3xl shadow-sm elevation-1">
        <Text className="font-bodyBold text-lg mb-4 text-on-surface">
          {editingId ? 'Edit Class' : 'Add New Class'}
        </Text>

        <Text className="font-bodyBold text-sm text-on-surface-variant mb-2 mt-4">Subject *</Text>
        <TextInput
          className="bg-surface-container-low p-4 rounded-xl font-body text-on-surface border border-outline-variant"
          placeholder="e.g. Mathematics"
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
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-2">
          <View className="flex-row gap-2">
            {DAYS.map((d) => (
              <TouchableOpacity
                key={d}
                onPress={() => setDay(day === d ? '' : d)}
                className={`px-4 py-2 rounded-full ${
                  day === d ? 'bg-primary' : 'bg-surface-container'
                }`}
              >
                <Text
                  className={`font-bodyBold text-xs ${
                    day === d ? 'text-white' : 'text-on-surface-variant'
                  }`}
                >
                  {d}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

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

        <Text className="font-bodyBold text-sm text-on-surface-variant mb-2 mt-4">Teacher Role (Optional)</Text>
        <TextInput
          className="bg-surface-container-low p-4 rounded-xl font-body text-on-surface border border-outline-variant"
          placeholder="e.g. Head of Mathematics"
          placeholderTextColor="#7a7487"
          value={teacherSubtitle}
          onChangeText={setTeacherSubtitle}
        />

        <Text className="font-bodyBold text-sm text-on-surface-variant mb-2 mt-4">Color Tag</Text>
        <View className="flex-row gap-3">
          {TAG_COLORS.map((color) => (
            <TouchableOpacity
              key={color.value}
              onPress={() => setSelectedColor(color.value as 'primary' | 'tertiary')}
              className={`flex-1 p-3 rounded-xl ${color.bg} ${
                selectedColor === color.value ? 'border-2 border-on-surface' : ''
              }`}
            >
              <Text className="text-white text-center font-bodyBold text-xs">{color.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View className="flex-row gap-3 mb-10">
        {editingId && (
          <TouchableOpacity
            onPress={resetForm}
            className="flex-1 bg-surface-container p-4 rounded-xl items-center"
          >
            <Text className="font-bodyBold text-on-surface text-base">Cancel</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          onPress={() => void handleSubmit()}
          className="flex-1 bg-primary p-4 rounded-xl items-center shadow-md elevation-2"
        >
          <Text className="font-bodyBold text-white text-base">
            {editingId ? 'Update Class' : 'Add to My Timetable'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};
