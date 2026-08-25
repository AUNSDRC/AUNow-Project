import React from 'react';
import { Text, TextProps } from 'react-native';
import { useRouter } from 'expo-router';

interface HashtagTextProps extends TextProps {
  content: string;
}

export const HashtagText = ({ content, style, ...props }: HashtagTextProps) => {
  const router = useRouter();

  const words = content.split(/(\s+)/);
  return (
    <Text style={style} {...props}>
      {words.map((word, index) => {
        if (word.startsWith('#') && word.length > 1) {
          const rawTag = word.replace(/[.,!?]+$/, '');
          const punctuation = word.slice(rawTag.length);
          return (
            <Text key={index}>
              <Text 
                className="text-primary-light dark:text-primary-dark font-bold"
                onPress={(e) => {
                  e.stopPropagation();
                  router.push(`/hashtag/${encodeURIComponent(rawTag.slice(1))}`);
                }}
              >
                {rawTag}
              </Text>
              {punctuation}
            </Text>
          );
        }
        return <Text key={index}>{word}</Text>;
      })}
    </Text>
  );
};
