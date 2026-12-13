from datetime import datetime

from django.shortcuts import get_object_or_404, render
from django.views.generic import ListView

from subscription.models import SubscriptionFitnessVideo, PaymentSubscription
from video.forms import CHOICES_TYPES, CHOICES_BODY_PARTS
from video.models import FitVideo, TIME_CHOICES, Trainer, Timetable


class AllVideos(ListView):
    def get(self, request):
        user = request.user

        if user.is_authenticated:
            try:
                subscription = SubscriptionFitnessVideo.objects.filter(
                    user=user,
                    active=True
                )
                sub_types = subscription.values_list('sub_type', flat=True)

                if sub_types:

                    if sub_types[0] == 'type_00':
                        sub_types_all = ['type_01', 'type_02', 'type_03', 'type_04', 'type_05']
                        timetables = Timetable.objects.filter(sub_bay_type__in=sub_types_all).order_by('-id')
                    else:
                        timetables = Timetable.objects.filter(sub_bay_type__in=sub_types)
                else:
                    timetables = Timetable.objects.none()

            except SubscriptionFitnessVideo.DoesNotExist:
                timetables = Timetable.objects.none()
        else:
            timetables = Timetable.objects.none()

        if timetables:
            fit_videos = FitVideo.objects.filter(
                trainer__first_name='Simona'
            ).order_by('-created_at')

            context = {
                'fit_videos': fit_videos,
                'times': TIME_CHOICES,
                'types': CHOICES_TYPES,
                'body_parts': CHOICES_BODY_PARTS,
            }
        else:
            context = {
                'times': TIME_CHOICES,
                'types': CHOICES_TYPES,
                'body_parts': CHOICES_BODY_PARTS,
            }

        return render(request, 'video/videos.html', context)


class Timetables(ListView):
    def get(self, request):

        payment_subscriptions = PaymentSubscription.objects.all().order_by('-id')

        user = request.user
        if user.is_authenticated:
            try:
                subscription = SubscriptionFitnessVideo.objects.filter(
                    user=user,
                    active=True
                )
                sub_types = subscription.values_list('sub_type', flat=True)

                if sub_types:

                    if sub_types[0] == 'type_00':

                        sub_types_all = ['type_01', 'type_02', 'type_03', 'type_04', 'type_05']
                        timetables = Timetable.objects.filter(sub_bay_type__in=sub_types_all).order_by('-id')
                    else:
                        timetables = Timetable.objects.filter(sub_bay_type__in=sub_types)
                else:
                    timetables = Timetable.objects.none()

            except SubscriptionFitnessVideo.DoesNotExist:
                timetables = Timetable.objects.none()
        else:
            timetables = Timetable.objects.none()

        context = {
            'timetables': timetables,
            'payment_subscriptions': payment_subscriptions,
        }

        return render(request, 'timetable/timetable.html', context)


class TimetablesMarathon(ListView):
    def get(self, request):
        user = request.user
        if user.is_authenticated:
            try:
                subscription = SubscriptionFitnessVideo.objects.filter(
                    user=user,
                    active=True
                )
                sub_types = subscription.values_list('sub_type', flat=True)

                if 'type_04' in sub_types:
                    timetables = Timetable.objects.filter(sub_bay_type='type_04')
                else:
                    timetables = None

            except SubscriptionFitnessVideo.DoesNotExist:
                timetables = Timetable.objects.none()
        else:
            timetables = Timetable.objects.none()

        context = {
            'timetables': timetables,
        }

        return render(request, 'timetable/timetable_marathon.html', context)


class TimetablesBeginner(ListView):
    def get(self, request):
        user = request.user
        if user.is_authenticated:
            try:
                subscription = SubscriptionFitnessVideo.objects.filter(
                    user=user,
                    active=True
                )
                sub_types = subscription.values_list('sub_type', flat=True)

                if 'type_05' in sub_types:
                    timetables = Timetable.objects.filter(sub_bay_type='type_05')
                else:
                    timetables = None

            except SubscriptionFitnessVideo.DoesNotExist:
                timetables = Timetable.objects.none()
        else:
            timetables = Timetable.objects.none()

        context = {
            'timetables': timetables,
        }

        return render(request, 'timetable/timetable_beginner.html', context)


def payment_subscription_payment(request, pk):
    payment_subscription = get_object_or_404(
        PaymentSubscription,
        pk=pk
    )

    return render(
        request,
        'timetable/payment_subscription_payment.html',
        {
            'payment_subscription': payment_subscription,
        }
    )
