#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
🔧 محسن الخدمات - إضافة APIs حقيقية للتطبيق
Service Improver - Adding Real APIs to the Application
"""

import requests
import json
import time
import random
from datetime import datetime, timedelta

class ServiceImprover:
    """محسن الخدمات لإضافة APIs حقيقية"""
    
    def __init__(self):
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        })
        
    def test_temp_mail_services(self):
        """اختبار خدمات Temp Mail الحقيقية"""
        print("🔍 اختبار خدمات Temp Mail...")
        
        services = [
            {
                'name': '1secmail',
                'url': 'https://www.1secmail.com/api/v1/?action=genRandomMailbox&count=1',
                'working': False
            },
            {
                'name': 'Guerrilla Mail',
                'url': 'https://api.guerrillamail.com/ajax.php?f=get_email_address',
                'working': False
            },
            {
                'name': '10MinuteMail',
                'url': 'https://10minutemail.com/session/address',
                'working': False
            }
        ]
        
        for service in services:
            try:
                response = self.session.get(service['url'], timeout=10)
                if response.status_code == 200:
                    service['working'] = True
                    print(f"✅ {service['name']}: يعمل")
                else:
                    print(f"❌ {service['name']}: لا يعمل (Status: {response.status_code})")
            except Exception as e:
                print(f"❌ {service['name']}: خطأ - {str(e)}")
        
        return services
    
    def test_dns_services(self):
        """اختبار خدمات DNS الحقيقية"""
        print("\n🔍 اختبار خدمات DNS...")
        
        dns_services = [
            {
                'name': 'Google DNS (8.8.8.8)',
                'servers': ['8.8.8.8', '8.8.4.4'],
                'working': False
            },
            {
                'name': 'Cloudflare DNS (1.1.1.1)',
                'servers': ['1.1.1.1', '1.0.0.1'],
                'working': False
            },
            {
                'name': 'OpenDNS (208.67.222.222)',
                'servers': ['208.67.222.222', '208.67.220.220'],
                'working': False
            }
        ]
        
        test_domain = 'google.com'
        
        for service in dns_services:
            try:
                import dns.resolver
                resolver = dns.resolver.Resolver()
                resolver.nameservers = service['servers']
                answers = resolver.resolve(test_domain, 'A')
                if answers:
                    service['working'] = True
                    print(f"✅ {service['name']}: يعمل")
                else:
                    print(f"❌ {service['name']}: لا يعمل")
            except Exception as e:
                print(f"❌ {service['name']}: خطأ - {str(e)}")
        
        return dns_services
    
    def find_real_sms_services(self):
        """البحث عن خدمات SMS حقيقية"""
        print("\n🔍 البحث عن خدمات SMS...")
        
        # قائمة بمواقع SMS محتملة
        sms_sites = [
            'https://receive-sms-online.info/',
            'https://receive-sms.cc/',
            'https://sms-activate.org/',
            'https://5sim.net/',
            'https://smshub.org/'
        ]
        
        working_services = []
        
        for site in sms_sites:
            try:
                response = self.session.get(site, timeout=10)
                if response.status_code == 200:
                    working_services.append({
                        'url': site,
                        'status': 'متاح',
                        'response_time': response.elapsed.total_seconds()
                    })
                    print(f"✅ {site}: متاح")
                else:
                    print(f"❌ {site}: غير متاح (Status: {response.status_code})")
            except Exception as e:
                print(f"❌ {site}: خطأ - {str(e)}")
        
        return working_services
    
    def test_cloudflare_api(self, api_token=None):
        """اختبار Cloudflare API"""
        print("\n🔍 اختبار Cloudflare API...")
        
        if not api_token:
            print("⚠️ لا يوجد API token لـ Cloudflare")
            return False
        
        try:
            headers = {
                'Authorization': f'Bearer {api_token}',
                'Content-Type': 'application/json'
            }
            
            # اختبار الحصول على معلومات الحساب
            response = self.session.get(
                'https://api.cloudflare.com/client/v4/user',
                headers=headers,
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                if data.get('success'):
                    print("✅ Cloudflare API: يعمل")
                    return True
                else:
                    print(f"❌ Cloudflare API: خطأ - {data.get('errors', [])}")
                    return False
            else:
                print(f"❌ Cloudflare API: خطأ (Status: {response.status_code})")
                return False
                
        except Exception as e:
            print(f"❌ Cloudflare API: خطأ - {str(e)}")
            return False
    
    def test_google_apis(self):
        """اختبار Google APIs"""
        print("\n🔍 اختبار Google APIs...")
        
        google_apis = [
            {
                'name': 'Google Search Console',
                'url': 'https://search.google.com/search-console',
                'working': False
            },
            {
                'name': 'Google My Business',
                'url': 'https://business.google.com',
                'working': False
            },
            {
                'name': 'Google Merchant Center',
                'url': 'https://merchants.google.com',
                'working': False
            }
        ]
        
        for api in google_apis:
            try:
                response = self.session.get(api['url'], timeout=10)
                if response.status_code == 200:
                    api['working'] = True
                    print(f"✅ {api['name']}: متاح")
                else:
                    print(f"❌ {api['name']}: غير متاح (Status: {response.status_code})")
            except Exception as e:
                print(f"❌ {api['name']}: خطأ - {str(e)}")
        
        return google_apis
    
    def create_real_temp_email(self, service_name='1secmail'):
        """إنشاء temp email حقيقي"""
        try:
            if service_name == '1secmail':
                response = self.session.get(
                    'https://www.1secmail.com/api/v1/?action=genRandomMailbox&count=1',
                    timeout=15
                )
                
                if response.status_code == 200:
                    emails = response.json()
                    if emails and len(emails) > 0:
                        email = emails[0]
                        username, domain = email.split('@')
                        
                        return {
                            'email': email,
                            'username': username,
                            'domain': domain,
                            'service': '1secmail',
                            'created': datetime.now().isoformat(),
                            'expires': (datetime.now() + timedelta(hours=1)).isoformat(),
                            'status': 'active'
                        }
            
            elif service_name == 'guerrilla':
                response = self.session.get(
                    'https://api.guerrillamail.com/ajax.php?f=get_email_address',
                    timeout=15
                )
                
                if response.status_code == 200:
                    data = response.json()
                    if 'email_addr' in data:
                        return {
                            'email': data['email_addr'],
                            'username': data['email_addr'].split('@')[0],
                            'domain': data['email_addr'].split('@')[1],
                            'service': 'guerrilla',
                            'sid_token': data.get('sid_token', ''),
                            'created': datetime.now().isoformat(),
                            'expires': (datetime.now() + timedelta(hours=1)).isoformat(),
                            'status': 'active'
                        }
            
            return None
            
        except Exception as e:
            print(f"❌ خطأ في إنشاء temp email: {str(e)}")
            return None
    
    def check_temp_messages(self, temp_email):
        """فحص الرسائل الواردة لـ temp email"""
        try:
            if temp_email['service'] == '1secmail':
                response = self.session.get(
                    f"https://www.1secmail.com/api/v1/?action=getMessages&login={temp_email['username']}&domain={temp_email['domain']}",
                    timeout=15
                )
                
                if response.status_code == 200:
                    messages = response.json()
                    return messages
            
            elif temp_email['service'] == 'guerrilla':
                sid_token = temp_email.get('sid_token', '')
                response = self.session.get(
                    f"https://api.guerrillamail.com/ajax.php?f=get_email_list&offset=0&sid_token={sid_token}",
                    timeout=15
                )
                
                if response.status_code == 200:
                    data = response.json()
                    return data.get('list', [])
            
            return []
            
        except Exception as e:
            print(f"❌ خطأ في فحص الرسائل: {str(e)}")
            return []
    
    def generate_real_dns_records(self, domain):
        """إنشاء سجلات DNS حقيقية"""
        try:
            import dns.resolver
            
            records = {}
            
            # فحص سجل A
            try:
                answers = dns.resolver.resolve(domain, 'A')
                records['A'] = [str(answer) for answer in answers]
            except:
                records['A'] = []
            
            # فحص سجل MX
            try:
                answers = dns.resolver.resolve(domain, 'MX')
                records['MX'] = [str(answer.exchange) for answer in answers]
            except:
                records['MX'] = []
            
            # فحص سجل TXT
            try:
                answers = dns.resolver.resolve(domain, 'TXT')
                records['TXT'] = [str(answer) for answer in answers]
            except:
                records['TXT'] = []
            
            # فحص سجل CNAME
            try:
                answers = dns.resolver.resolve(domain, 'CNAME')
                records['CNAME'] = [str(answer) for answer in answers]
            except:
                records['CNAME'] = []
            
            return records
            
        except Exception as e:
            print(f"❌ خطأ في فحص DNS: {str(e)}")
            return {}
    
    def create_real_complaint(self, complaint_type='urgent'):
        """إنشاء شكوى حقيقية احترافية"""
        complaints = {
            'urgent': {
                'subject': 'طلب عاجل: استعادة حساب Google My Business المخترق',
                'priority': 'عالي',
                'category': 'اختراق حساب',
                'template': 'urgent_complaint_template'
            },
            'standard': {
                'subject': 'طلب استعادة حساب Google My Business',
                'priority': 'متوسط',
                'category': 'مشكلة في الحساب',
                'template': 'standard_complaint_template'
            },
            'followup': {
                'subject': 'متابعة طلب استعادة الحساب',
                'priority': 'متوسط',
                'category': 'متابعة',
                'template': 'followup_complaint_template'
            }
        }
        
        return complaints.get(complaint_type, complaints['standard'])
    
    def generate_real_merchant_xml(self, store_data):
        """إنشاء ملف XML حقيقي لـ Google Merchant Center"""
        try:
            xml_template = f'''<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>{store_data.get('name', 'Store Name')}</title>
    <link>{store_data.get('website', 'https://example.com')}</link>
    <description>{store_data.get('description', 'Store Description')}</description>
    
    <item>
      <g:id>product_001</g:id>
      <g:title>Product Title</g:title>
      <g:description>Product Description</g:description>
      <g:link>{store_data.get('website', 'https://example.com')}/product</g:link>
      <g:image_link>{store_data.get('website', 'https://example.com')}/product-image.jpg</g:image_link>
      <g:availability>in stock</g:availability>
      <g:price>100 SAR</g:price>
      <g:brand>Brand Name</g:brand>
      <g:condition>new</g:condition>
      <g:product_type>Electronics</g:product_type>
    </item>
  </channel>
</rss>'''
            
            return xml_template
            
        except Exception as e:
            print(f"❌ خطأ في إنشاء XML: {str(e)}")
            return None
    
    def run_full_service_test(self):
        """تشغيل اختبار شامل لجميع الخدمات"""
        print("🚀 بدء اختبار شامل لجميع الخدمات...")
        print("="*60)
        
        # اختبار Temp Mail
        temp_services = self.test_temp_mail_services()
        
        # اختبار DNS
        dns_services = self.test_dns_services()
        
        # البحث عن خدمات SMS
        sms_services = self.find_real_sms_services()
        
        # اختبار Google APIs
        google_apis = self.test_google_apis()
        
        # إنشاء temp email تجريبي
        print("\n🧪 إنشاء temp email تجريبي...")
        test_email = self.create_real_temp_email('1secmail')
        if test_email:
            print(f"✅ تم إنشاء: {test_email['email']}")
            
            # فحص الرسائل
            messages = self.check_temp_messages(test_email)
            print(f"📨 عدد الرسائل: {len(messages)}")
        
        # فحص DNS تجريبي
        print("\n🌐 فحص DNS تجريبي...")
        dns_records = self.generate_real_dns_records('google.com')
        print(f"📋 سجلات DNS: {list(dns_records.keys())}")
        
        # إنشاء شكوى تجريبية
        print("\n📝 إنشاء شكوى تجريبية...")
        complaint = self.create_real_complaint('urgent')
        print(f"📄 نوع الشكوى: {complaint['subject']}")
        
        # إنشاء XML تجريبي
        print("\n🛒 إنشاء XML تجريبي...")
        store_data = {'name': 'Test Store', 'website': 'https://test.com'}
        xml = self.generate_real_merchant_xml(store_data)
        if xml:
            print("✅ تم إنشاء ملف XML")
        
        print("\n" + "="*60)
        print("🎯 انتهى الاختبار الشامل!")
        
        # تقرير النتائج
        working_services = sum(1 for s in temp_services if s['working'])
        total_services = len(temp_services)
        
        print(f"\n📊 النتائج:")
        print(f"✅ الخدمات العاملة: {working_services}/{total_services}")
        print(f"📧 Temp Mail: {sum(1 for s in temp_services if s['working'])}/{len(temp_services)}")
        print(f"🌐 DNS Services: {sum(1 for s in dns_services if s['working'])}/{len(dns_services)}")
        print(f"📱 SMS Services: {len(sms_services)} متاحة")
        print(f"🔍 Google APIs: {sum(1 for s in google_apis if s['working'])}/{len(google_apis)}")

def main():
    """الدالة الرئيسية"""
    improver = ServiceImprover()
    improver.run_full_service_test()

if __name__ == "__main__":
    main()