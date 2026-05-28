from rest_framework import serializers
from .models import KnowledgeBase, KnowledgeBaseArticle


class KnowledgeBaseArticleSerializer(serializers.ModelSerializer):
    class Meta:
        model = KnowledgeBaseArticle
        fields = ['id', 'title', 'content', 'order', 'created_at', 'updated_at']

    def to_representation(self, instance):
        return {
            'id': instance.id,
            'title': instance.title,
            'content': instance.content,
            'order': instance.order,
            'createdAt': instance.created_at.isoformat(),
            'updatedAt': instance.updated_at.isoformat(),
        }


class KnowledgeBaseSerializer(serializers.ModelSerializer):
    articles = serializers.SerializerMethodField()

    class Meta:
        model = KnowledgeBase
        fields = ['id', 'title', 'description', 'articles']

    def get_articles(self, obj):
        qs = obj.articles.filter(is_published=True).order_by('order', 'created_at')
        return KnowledgeBaseArticleSerializer(qs, many=True).data

    def to_representation(self, instance):
        return {
            'id': instance.id,
            'title': instance.title,
            'description': instance.description,
            'articles': self.get_articles(instance),
        }
