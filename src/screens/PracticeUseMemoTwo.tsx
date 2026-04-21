import React, { useState, useMemo } from 'react';                                   
  import { View, Text, TouchableOpacity } from 'react-native';
                                                                               
  const STUDENTS = Array.from({ length: 5_000 }, (_, i) => ({
    id: i,                                                                     
    name: `Student ${i + 1}`,                                                  
    grade: Math.floor(Math.random() * 100) + 1,                              
  }));                                                                         
                  
  export default function GradeCalculator() {                                  
    const [filter, setFilter] = useState('all');
    const [darkMode, setDarkMode] = useState(false);                           
                  
    const filtered = useMemo(() => STUDENTS.filter(s => {                                  
      if (filter === 'pass') return s.grade >= 60;
      if (filter === 'fail') return s.grade < 60;                              
      return true;
    }), [filter]);                                                                
                  
    const highest = useMemo(() => filtered.reduce((max, s) => s.grade > max ? s.grade : max, 
  0), [filtered]);
    const lowest = useMemo(() => filtered.reduce((min, s) => s.grade < min ? s.grade : min,  
  100), [filtered]);                                                                        
    const average = useMemo(() => Math.round(filtered.reduce((sum, s) => sum + s.grade, 0) /
  filtered.length), [filtered]);                                                            
                  
    return (                                                                 
      <View style={{ flex: 1, backgroundColor: darkMode ? '#000' : '#fff', 
  padding: 24 }}>                                                              
        <TouchableOpacity onPress={() => setDarkMode(d => !d)}>
          <Text>Toggle Dark Mode</Text>                                        
        </TouchableOpacity>                                                    
                                                                             
        <Text>Filter: {filter}</Text>                                          
        <Text>Highest Grade: {highest}</Text>
        <Text>Lowest Grade: {lowest}</Text>                                  
        <Text>Average Grade: {average}</Text>                                  
   
        {['all', 'pass', 'fail'].map(f => (                                    
          <TouchableOpacity key={f} onPress={() => setFilter(f)}>
            <Text>{f}</Text>                                                   
          </TouchableOpacity>
        ))}                                                                    
      </View>     
    );                                                                       
  }