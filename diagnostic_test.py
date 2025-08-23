#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
🔍 ملف تشخيص شامل للتطبيق الخارق للعلامة الزرقاء
Comprehensive Diagnostic Test for Super Blue Badge App
"""

import sys
import os
import importlib
import traceback
from datetime import datetime

def test_imports():
    """اختبار استيراد المكتبات المطلوبة"""
    print("🔍 اختبار استيراد المكتبات...")
    
    required_modules = [
        'tkinter',
        'requests',
        'bs4',
        'lxml',
        'dns.resolver',
        'PIL',
        'json',
        'datetime',
        'threading',
        'webbrowser',
        'smtplib',
        'email'
    ]
    
    results = {}
    for module in required_modules:
        try:
            importlib.import_module(module)
            results[module] = "✅ متاح"
            print(f"  ✅ {module}")
        except ImportError as e:
            results[module] = f"❌ غير متاح: {e}"
            print(f"  ❌ {module}: {e}")
        except Exception as e:
            results[module] = f"⚠️ خطأ: {e}"
            print(f"  ⚠️ {module}: {e}")
    
    return results

def test_file_compilation():
    """اختبار ترجمة الملفات"""
    print("\n🔍 اختبار ترجمة الملفات...")
    
    python_files = [
        'super_blue_badge_app.py',
        'blue_badge_app.py',
        'complaint_generator.py',
        'dns_checker.py',
        'email_generator.py',
        'website_optimizer.py'
    ]
    
    results = {}
    for file in python_files:
        if os.path.exists(file):
            try:
                with open(file, 'r', encoding='utf-8') as f:
                    compile(f.read(), file, 'exec')
                results[file] = "✅ صحيح"
                print(f"  ✅ {file}")
            except SyntaxError as e:
                results[file] = f"❌ خطأ في التركيب: {e}"
                print(f"  ❌ {file}: خطأ في التركيب - {e}")
            except Exception as e:
                results[file] = f"⚠️ خطأ: {e}"
                print(f"  ⚠️ {file}: {e}")
        else:
            results[file] = "❌ غير موجود"
            print(f"  ❌ {file}: غير موجود")
    
    return results

def test_basic_functionality():
    """اختبار الوظائف الأساسية"""
    print("\n🔍 اختبار الوظائف الأساسية...")
    
    results = {}
    
    # اختبار DNS
    try:
        import dns.resolver
        resolver = dns.resolver.Resolver()
        resolver.nameservers = ['8.8.8.8']
        answers = resolver.resolve('google.com', 'A')
        results['DNS Resolution'] = "✅ يعمل"
        print("  ✅ DNS Resolution")
    except Exception as e:
        results['DNS Resolution'] = f"❌ لا يعمل: {e}"
        print(f"  ❌ DNS Resolution: {e}")
    
    # اختبار HTTP Requests
    try:
        import requests
        response = requests.get('https://httpbin.org/get', timeout=5)
        if response.status_code == 200:
            results['HTTP Requests'] = "✅ يعمل"
            print("  ✅ HTTP Requests")
        else:
            results['HTTP Requests'] = f"⚠️ استجابة غير متوقعة: {response.status_code}"
            print(f"  ⚠️ HTTP Requests: استجابة غير متوقعة - {response.status_code}")
    except Exception as e:
        results['HTTP Requests'] = f"❌ لا يعمل: {e}"
        print(f"  ❌ HTTP Requests: {e}")
    
    # اختبار GUI
    try:
        import tkinter as tk
        root = tk.Tk()
        root.withdraw()  # إخفاء النافذة
        results['GUI (tkinter)'] = "✅ يعمل"
        print("  ✅ GUI (tkinter)")
        root.destroy()
    except Exception as e:
        results['GUI (tkinter)'] = f"❌ لا يعمل: {e}"
        print(f"  ❌ GUI (tkinter): {e}")
    
    # اختبار معالجة الصور
    try:
        from PIL import Image, ImageDraw, ImageFont
        img = Image.new('RGB', (100, 100), color='white')
        draw = ImageDraw.Draw(img)
        results['Image Processing'] = "✅ يعمل"
        print("  ✅ Image Processing")
    except Exception as e:
        results['Image Processing'] = f"❌ لا يعمل: {e}"
        print(f"  ❌ Image Processing: {e}")
    
    return results

def test_app_initialization():
    """اختبار تهيئة التطبيق"""
    print("\n🔍 اختبار تهيئة التطبيق...")
    
    results = {}
    
    try:
        # استيراد التطبيق الرئيسي
        from super_blue_badge_app import SuperBlueBadgeApp
        
        # اختبار إنشاء كائن التطبيق (بدون تشغيل GUI)
        import tkinter as tk
        root = tk.Tk()
        root.withdraw()  # إخفاء النافذة
        
        app = SuperBlueBadgeApp(root)
        
        # اختبار البيانات الأساسية
        if hasattr(app, 'business_data') and isinstance(app.business_data, dict):
            results['App Initialization'] = "✅ يعمل"
            print("  ✅ App Initialization")
        else:
            results['App Initialization'] = "⚠️ البيانات الأساسية غير صحيحة"
            print("  ⚠️ App Initialization: البيانات الأساسية غير صحيحة")
        
        root.destroy()
            
    except Exception as e:
        results['App Initialization'] = f"❌ لا يعمل: {e}"
        print(f"  ❌ App Initialization: {e}")
        traceback.print_exc()
    
    return results

def generate_report(import_results, compilation_results, functionality_results, app_results):
    """إنشاء تقرير شامل"""
    print("\n" + "="*60)
    print("📊 تقرير التشخيص الشامل")
    print("="*60)
    
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    print(f"📅 التاريخ: {timestamp}")
    print(f"🐍 إصدار Python: {sys.version}")
    print(f"💻 النظام: {sys.platform}")
    
    # ملخص النتائج
    total_tests = len(import_results) + len(compilation_results) + len(functionality_results) + len(app_results)
    passed_tests = 0
    failed_tests = 0
    warnings = 0
    
    for results in [import_results, compilation_results, functionality_results, app_results]:
        for status in results.values():
            if "✅" in status:
                passed_tests += 1
            elif "❌" in status:
                failed_tests += 1
            elif "⚠️" in status:
                warnings += 1
    
    print(f"\n📈 ملخص النتائج:")
    print(f"  ✅ نجح: {passed_tests}")
    print(f"  ❌ فشل: {failed_tests}")
    print(f"  ⚠️ تحذيرات: {warnings}")
    print(f"  📊 إجمالي: {total_tests}")
    
    # حفظ التقرير
    report_filename = f"diagnostic_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.txt"
    
    with open(report_filename, 'w', encoding='utf-8') as f:
        f.write("🔍 تقرير التشخيص الشامل - التطبيق الخارق للعلامة الزرقاء\n")
        f.write("="*60 + "\n")
        f.write(f"📅 التاريخ: {timestamp}\n")
        f.write(f"🐍 إصدار Python: {sys.version}\n")
        f.write(f"💻 النظام: {sys.platform}\n\n")
        
        f.write("📈 ملخص النتائج:\n")
        f.write(f"  ✅ نجح: {passed_tests}\n")
        f.write(f"  ❌ فشل: {failed_tests}\n")
        f.write(f"  ⚠️ تحذيرات: {warnings}\n")
        f.write(f"  📊 إجمالي: {total_tests}\n\n")
        
        f.write("🔍 تفاصيل الاختبارات:\n")
        f.write("-"*40 + "\n")
        
        for test_name, results in [
            ("استيراد المكتبات", import_results),
            ("ترجمة الملفات", compilation_results),
            ("الوظائف الأساسية", functionality_results),
            ("تهيئة التطبيق", app_results)
        ]:
            f.write(f"\n{test_name}:\n")
            for item, status in results.items():
                f.write(f"  {item}: {status}\n")
    
    print(f"\n💾 تم حفظ التقرير في: {report_filename}")
    
    # التوصيات
    print(f"\n💡 التوصيات:")
    if failed_tests == 0:
        print("  🎉 التطبيق جاهز للاستخدام!")
    else:
        print("  🔧 يرجى إصلاح المشاكل المذكورة أعلاه")
        print("  📚 راجع ملف التقرير للتفاصيل")
    
    if warnings > 0:
        print("  ⚠️ هناك تحذيرات - راجعها للتأكد من الأداء الأمثل")

def main():
    """الدالة الرئيسية"""
    print("🚀 بدء التشخيص الشامل للتطبيق...")
    print("="*60)
    
    # تشغيل جميع الاختبارات
    import_results = test_imports()
    compilation_results = test_file_compilation()
    functionality_results = test_basic_functionality()
    app_results = test_app_initialization()
    
    # إنشاء التقرير
    generate_report(import_results, compilation_results, functionality_results, app_results)
    
    print("\n🎯 انتهى التشخيص!")

if __name__ == "__main__":
    main()